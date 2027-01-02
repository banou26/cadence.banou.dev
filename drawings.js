// The demo's MP4s each have one AVC track, one contiguous mdat and closed keyframes.
function packets(bytes) {
  const view = new DataView(bytes.buffer)
  const uint = (at) => view.getUint32(at)
  const check = ok => { if (!ok) throw new Error('Invalid demo clip') }
  const box = (parent, name, skip = 0) => {
    const end = parent.byteOffset + parent.length
    for (let p = parent.byteOffset + skip; p + 8 <= end;) {
      const size = uint(p)
      check(size >= 8 && p + size <= end)
      if (String.fromCharCode(...bytes.subarray(p + 4, p + 8)) === name) return bytes.subarray(p + 8, p + size)
      p += size
    }
    throw new Error('Missing ' + name)
  }
  const table = ['moov', 'trak', 'mdia', 'minf', 'stbl'].reduce((p, name) => box(p, name), bytes)
  const track = box(box(table, 'stsd'), 'avc1', 8)
  const description = box(track, 'avcC', 78)
  const codec = 'avc1.' + Array.from(description.subarray(1, 4), b => b.toString(16).padStart(2, '0')).join('')
  const config = { codec, description, codedWidth: view.getUint16(track.byteOffset + 24), codedHeight: view.getUint16(track.byteOffset + 26), optimizeForLatency: true }
  const sizes = box(table, 'stsz')
  const count = uint(sizes.byteOffset + 8)
  check(count > 0 && uint(sizes.byteOffset + 4) === 0 && sizes.length === 12 + 4 * count)
  const expand = name => {
    const data = box(table, name), values = []
    check(data[0] === 0 && data.length === 8 + 8 * uint(data.byteOffset + 4))
    for (let i = 8; i < data.length; i += 8) {
      const n = uint(data.byteOffset + i)
      check(n <= count - values.length)
      for (let j = 0; j < n; j++) values.push(uint(data.byteOffset + i + 4))
    }
    check(values.length === count)
    return values
  }
  const duration = expand('stts'), delay = expand('ctts')
  const keys = box(table, 'stss')
  const payload = box(bytes, 'mdat')
  let time = 0, pos = 0
  const samples = duration.map((dt, i) => {
    const stop = pos + uint(sizes.byteOffset + 12 + 4 * i)
    check(pos < stop && stop <= payload.length)
    const sample = { data: payload.subarray(pos, stop), pts: time + delay[i], type: 'delta', index: i }
    time += dt
    pos = stop
    return sample
  })
  check(pos === payload.length && keys.length === 8 + 4 * uint(keys.byteOffset + 4))
  for (let i = 8; i < keys.length; i += 4) samples[uint(keys.byteOffset + i) - 1].type = 'key'
  // Keep decode order. Assign the displayed drawing number after reordering B pictures.
  const display = [...samples].sort((a, b) => a.pts - b.pts)
  display.forEach((sample, n) => {
    check((n || sample.type === 'key') && (!n || display[n - 1].pts < sample.pts))
    check(sample.type !== 'key' || sample.index === n)
    sample.timestamp = n * 1000
  })
  return { config, samples, display }
}

async function loadClip(id, signal) {
  signal?.throwIfAborted()
  const controller = new AbortController()
  let cancel
  // The codec support check has no AbortSignal. Bound it and the download together.
  const stopped = new Promise((_, reject) => {
    cancel = () => {
      const reason = signal?.aborted ? signal.reason : new Error('Timed out loading the clip')
      reject(reason)
      controller.abort(reason)
    }
  })
  const wait = task => Promise.race([task, stopped])
  const timer = setTimeout(cancel, 15000)
  signal?.addEventListener('abort', cancel, { once: true })
  try {
    const url = new URL('./media/' + id + '-original.mp4', import.meta.url)
    const response = await wait(fetch(url, { signal: controller.signal }))
    if (!response.ok) throw new Error('Could not load the clip')
    const clip = packets(new Uint8Array(await wait(response.arrayBuffer())))
    if (!(await wait(VideoDecoder.isConfigSupported(clip.config))).supported) throw new Error('AVC decoding unavailable')
    return clip
  } finally {
    clearTimeout(timer)
    signal?.removeEventListener('abort', cancel)
  }
}

/** request(n) keeps n and its neighbours available. get(i) borrows a frame until the next request or close. */
export async function openDrawings(id, { signal, onFrame, onError } = {}) {
  if (typeof VideoDecoder === 'undefined' || typeof EncodedVideoChunk === 'undefined') throw new Error('Video decoding unavailable')
  const { config, samples, display } = await loadClip(id, signal)
  signal?.throwIfAborted()
  const count = samples.length, frames = new Map(), pending = new Set()
  let decoder, next = 0, wanted = -1, closed = false, lead = 7, timer, deadline
  // A packet can be three drawings ahead in presentation order.
  const keep = i => i >= wanted - 2 && i <= wanted + 10
  const needed = i => i >= 0 && i < count && !frames.has(i)
  const ready = () => !needed(wanted - 1) && !needed(wanted) && !needed(wanted + 1)

  function stop() {
    const previous = decoder
    decoder = undefined
    if (previous && previous.state !== 'closed') previous.close()
    pending.clear()
    clearTimeout(timer)
    timer = undefined
  }
  function close() {
    closed = true
    signal?.removeEventListener('abort', close)
    stop()
    for (const frame of frames.values()) frame.close()
    frames.clear()
  }
  function fail(error) {
    if (closed) return
    close()
    onError?.(error)
  }
  // Some decoders accept more than a full reorder window before returning any
  // pictures. Prime them a few inputs at a time without retaining extra surfaces.
  function watch() {
    if (closed || ready()) {
      clearTimeout(timer)
      timer = deadline = undefined
    } else if (timer === undefined) {
      // Playback can seek past a stalled decoder every few frames. Keep the
      // original deadline across restarts until a request is satisfied.
      const now = performance.now()
      deadline ??= now + 4000
      const remaining = deadline - now
      if (remaining <= 0) return fail(new Error('Timed out decoding the clip'))
      const prime = lead < 23 && next < count && remaining > 250
      timer = setTimeout(() => {
        if (!prime) return fail(new Error('Timed out decoding the clip'))
        timer = undefined
        lead += 4
        feed()
        watch()
      }, prime ? 250 : remaining)
    }
  }
  function feed() {
    try {
      while (next < count && next <= wanted + lead && decoder.decodeQueueSize < 4) {
        const sample = samples[next++]
        pending.add(sample.index)
        decoder.decode(new EncodedVideoChunk(sample))
        if (next === count) {
          const current = decoder
          current.flush().catch(error => { if (current === decoder) fail(error) })
        }
      }
    } catch (error) { fail(error) }
  }
  function start(first) {
    stop()
    next = first
    while (samples[next].type !== 'key') next--
    const current = decoder = new VideoDecoder({
      error(error) { if (current === decoder) fail(error) },
      output(frame) {
        if (current !== decoder) return frame.close()
        const n = Math.round(frame.timestamp / 1000)
        if (!display[n] || !pending.delete(display[n].index)) {
          frame.close()
          return fail(new Error('Unexpected drawing number'))
        }
        if (!keep(n) || frames.has(n)) return frame.close()
        frames.set(n, frame)
        watch()
        onFrame?.(n)
      },
    })
    current.ondequeue = () => { if (current === decoder) feed() }
    current.configure(config)
  }
  function request(n) {
    if (closed) return
    if (!Number.isInteger(n) || n < 0 || n >= count) throw new RangeError('Invalid drawing number')
    if (n === wanted) return
    wanted = n
    for (const [i, frame] of frames) {
      if (!keep(i)) { frames.delete(i); frame.close() }
    }
    try {
      const passed = i => needed(i) && display[i].index < next && !pending.has(display[i].index)
      if (!decoder || n > next + 8 || passed(n - 1) || passed(n) || passed(n + 1)) start(Math.max(0, n - 1))
      feed()
      watch()
    } catch (error) { fail(error) }
  }
  signal?.addEventListener('abort', close, { once: true })
  return { count, get: i => frames.get(i), request, close }
}
