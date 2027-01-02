import { attachCadence, CADENCE_PICTURE_RATES, CADENCE_MOTION_BLURS } from './engine/a36/index.js'
import fragments from './fragments.js'

const period = 1001 / 24000
const workerUrl = new URL('./engine/a36/worker.js', import.meta.url)
const decoderUrl = new URL('./engine/a36/cadence-video.wasm', import.meta.url)

// The supplied MP4s have one AVC track with a contiguous media payload. Reuse
// the original compressed samples, replacing only their container headers.
export function fragment(id, source) {
  const [, encoded] = fragments[id]
  const file = new DataView(source)
  let pos = 0, media
  while (pos < file.byteLength) {
    const length = file.getUint32(pos)
    if (length < 8 || pos + length > file.byteLength) throw Error('Invalid clip')
    if (file.getUint32(pos + 4) === 0x6d646174) {
      if (media) throw Error('Unexpected second video track')
      media = new Uint8Array(source, pos + 8, length - 8)
    }
    pos += length
  }
  if (!media) throw Error('Empty clip')
  const headers = Uint8Array.from(atob(encoded), c => c.charCodeAt(0))
  const boxes = new DataView(headers.buffer)
  const out = new Uint8Array(headers.length + media.length)
  let i = 0, j = 0, split
  while (i < headers.length) {
    const n = boxes.getUint32(i), type = boxes.getUint32(i + 4)
    if (n < 8) throw Error('Invalid clip index')
    if (type === 0x6d6f6f66) split ??= i
    if (type === 0x6d646174) {
      out.set(headers.subarray(i, i + 8), i + j)
      out.set(media.subarray(j, j + n - 8), i + j + 8)
      i += 8
      j += n - 8
    } else {
      out.set(headers.subarray(i, i + n), i + j)
      i += n
    }
  }
  if (!split || i !== headers.length || j !== media.length) throw Error('Clip and index differ')
  return { init: out.buffer.slice(0, split), data: out.buffer.slice(split) }
}

let cached
async function packets(id, signal) {
  if (cached?.id === id) return cached
  const url = new URL('./media/' + id + '-original.mp4', import.meta.url)
  const response = await fetch(url, { signal })
  if (!response.ok) throw Error('Cannot load the original')
  const bytes = await response.arrayBuffer()
  signal.throwIfAborted()
  cached = { id, ...fragment(id, bytes) }
  return cached
}

export async function available() {
  if (!navigator.gpu || !window.OffscreenCanvas || !window.ImageBitmapRenderingContext) return false
  const device = await navigator.gpu.requestAdapter()
  return !!device && !device.info?.isFallbackAdapter
}

/** Start a new local run for one combination. Keep the existing media clock
 * moving until the new worker has seen the entire clip on its own paused video. */
export async function prepare(scene, fps, blur, canvas, signal, onFailure) {
  if (!CADENCE_PICTURE_RATES.includes(fps) || !CADENCE_MOTION_BLURS.includes(blur)) throw Error('Unknown setting')
  const { init, data } = await packets(scene.id, signal)
  signal.throwIfAborted()
  const video = document.createElement('video')
  video.playsInline = video.muted = true
  video.preload = 'auto'
  video.tabIndex = -1
  const Media = window.MediaSource ?? window.ManagedMediaSource
  const mime = 'video/mp4; codecs="avc1.64002a"'
  if (!Media?.isTypeSupported(mime)) throw Error('Clip playback unavailable')
  const source = new Media()
  video.disableRemotePlayback = true
  // The encoder stores two intervals of reorder delay. Both the video and
  // the worker must see the same presentation timestamps, including after seeks.
  const pts = -2 * period
  const url = URL.createObjectURL(source)
  let cadence, delivered = false
  signal.addEventListener('abort', () => {
    cadence?.destroy()
    URL.revokeObjectURL(url)
    if (!video.isConnected) {
      video.removeAttribute('src')
      video.load()
    }
  }, { once: true })
  await new Promise((ok, bad) => {
    video.onloadeddata = ok
    video.onerror = () => bad(Error('Clip unavailable'))
    source.addEventListener('sourceopen', () => {
      if (signal.aborted) return
      try {
        const buffer = source.addSourceBuffer(mime)
        buffer.timestampOffset = pts
        buffer.addEventListener('error', bad, { once: true })
        buffer.addEventListener('updateend', () => {
          if (signal.aborted) return
          try {
            buffer.addEventListener('updateend', () => {
              if (!signal.aborted && source.readyState === 'open') source.endOfStream()
            }, { once: true })
            buffer.appendBuffer(data)
          } catch (e) { bad(e) }
        }, { once: true })
        buffer.appendBuffer(init)
      } catch (e) { bad(e) }
    }, { once: true })
    video.src = url
    signal.addEventListener('abort', () => bad(signal.reason), { once: true })
  })
  video.onloadeddata = video.onerror = null
  signal.throwIfAborted()
  return new Promise((ok, bad) => {
    const duration = scene.frames * period
    let started
    const onEvent = event => {
      if (signal.aborted) return
      if (event.type === 'original') {
        if (delivered) onFailure(event.reason)
        else bad(Error(event.reason))
        return
      }
      if (event.type !== 'shot' || delivered) return
      if (event.end + 0.001 < duration) return
      const ms = performance.now() - started
      if (!(ms > 0)) return bad(Error('Missing analysis time'))
      delivered = true
      ok({ video, cadence, ms, realtime: duration * 1000 / ms })
    }
    cadence = attachCadence({ video, canvas, workerUrl, decoderUrl, onEvent, pictureRate: fps, motionBlur: blur, mode: 'keep' })
    signal.addEventListener('abort', () => bad(signal.reason), { once: true })
    started = performance.now()
    cadence.onOutput({ type: 'init', data: init })
    cadence.onOutput({ type: 'run', pts, from: 0 })
    cadence.onOutput({ type: 'fragment', data })
    cadence.onOutput({ type: 'end' })
  })
}
