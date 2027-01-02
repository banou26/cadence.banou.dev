import { openDrawings } from './drawings.js'
import { motionFor } from './motion.js'

const W = 1920, H = 1080

function reach([a, b, x, c, d, y]) {
  const at = (u, v) => Math.hypot((a - 1) * u + b * v + x, c * u + (d - 1) * v + y)
  return Math.max(at(0, 0), at(W - 1, 0), at(W - 1, H - 1), at(0, H - 1))
}

// Cadence positions the first pixel centre at zero. Canvas measures from its outer edge.
function place(ctx, image, [a, b, x, c, d, y]) {
  const scale = ctx.canvas.width / W, ratio = ctx.canvas.width / image.width
  ctx.setTransform(a * ratio, c * ratio, b * ratio, d * ratio,
    scale * (x + (1 - a - b) / 2), scale * (y + (1 - c - d) / 2))
  ctx.drawImage(image, 0, 0)
}

function layer(canvas = document.createElement('canvas')) {
  const ctx = canvas.getContext('2d', { alpha: false, willReadFrequently: true })
  if (!ctx) throw new Error('Canvas preview unavailable')
  return ctx
}

function size(ctx, units) {
  if (ctx.canvas.width === 16 * units && ctx.canvas.height === 9 * units) return
  ctx.canvas.width = 16 * units
  ctx.canvas.height = 9 * units
}

// Accumulate symmetrically about the centre picture, so exposed edges retain that drawing.
function expose(ctx, image, track, time, mode) {
  const open = mode === 'light' ? 0.25 : 0.7275
  const length = reach(track.blur(time - open / 2, time + open / 2)) * ctx.canvas.width / W
  const taps = Math.min(4, Math.max(1, Math.ceil(length / 2)))
  ctx.resetTransform()
  ctx.drawImage(image, 0, 0, ctx.canvas.width, ctx.canvas.height)
  let total = 1
  for (let i = 1; i <= taps; i++) {
    const offset = i / (2 * taps + 1)
    const x = Math.PI * 1.4302966531242027 * 2 * offset
    const weight = mode === 'light' ? 1 : 3 * (Math.sin(x) - x * Math.cos(x)) / (x * x * x)
    for (const direction of [-1, 1]) {
      total += weight
      ctx.globalAlpha = weight / total
      place(ctx, image, track.blur(time + direction * open * offset, time))
    }
  }
  ctx.globalAlpha = 1
}

/** Recorded camera paths for displays without WebGPU. The caller hides a missing picture. */
export async function openPicture(canvas, scene, options = {}) {
  const track = motionFor(scene.id)
  const screen = layer(canvas), picture = layer()
  const cache = [layer(), layer()].map(ctx => ({ ctx, frame: -1 }))
  const source = await openDrawings(scene.id, options)
  let closed = false
  function close() {
    if (closed) return
    closed = true
    options.signal?.removeEventListener('abort', close)
    source.close()
    for (const ctx of [picture, ...cache.map(slot => slot.ctx)]) ctx.canvas.width = 0
  }
  if (source.count !== track.count || source.count !== scene.frames || options.signal?.aborted) {
    close()
    options.signal?.throwIfAborted()
    throw new Error('Wrong scene length')
  }
  options.signal?.addEventListener('abort', close, { once: true })

  // Adjacent drawings occupy different slots. Scale once per source drawing and
  // keep a little extra detail so fractional canvas translations stay filtered.
  function scaled(frame, units) {
    const slot = cache[frame % 2]
    if (slot.frame !== frame || slot.ctx.canvas.width !== units * 16) {
      size(slot.ctx, units)
      slot.ctx.drawImage(source.get(frame), 0, 0, units * 16, units * 9)
      slot.frame = frame
    }
    return slot.ctx.canvas
  }
  function draw(index, rate, blur = 'off', pausedTime) {
    if (closed) return
    const time = Math.min(track.count - 1, Math.max(-0.5, pausedTime ??
      ((Math.round(track.first * 10) - 2) * rate + (2 * index + 1) * 120) / (10 * rate)))
    const n = Math.floor(time + 0.5)
    const held = track.held(time)
    const other = held ? n : Math.max(0, Math.min(track.count - 1, n + Math.sign(time - n)))
    source.request(n)
    if (closed || !source.get(n) || !source.get(other)) return

    const width = canvas.parentElement?.clientWidth || canvas.clientWidth || 960
    const limit = blur === 'off' ? 65 : 44
    const units = Math.min(rate > 60 ? Math.floor(limit * 0.8) : limit,
      Math.ceil(width * Math.min(2, devicePixelRatio) / 16))
    size(screen, units)
    const smear = !held && blur !== 'off'
    const ctx = smear ? picture : screen
    if (smear) size(picture, Math.ceil(units * 1.125))
    const resolution = Math.ceil(units * 1.25)
    const main = scaled(n, resolution)
    // A zoom can leave a corner outside both transformed views.
    ctx.resetTransform()
    ctx.drawImage(main, 0, 0, ctx.canvas.width, ctx.canvas.height)
    if (other !== n) place(ctx, scaled(other, resolution), track.map(other, time))
    if (!held && time !== n) place(ctx, main, track.map(n, time))
    if (smear) expose(screen, picture.canvas, track, time, blur)
    return { frame: n, moved: held ? 0 : Math.sign(time - n) * reach(track.map(time, n)) }
  }
  return { draw, close }
}
