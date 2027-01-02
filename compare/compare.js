import scenes from './scenes.js'

const RATES = [24, 30, 36, 40, 48, 60, 120]
/** What blurs a picture, by its number in the address. `open`: the part of a film frame over which it is smeared along the camera's path. `fade`: it
 * fades into the next one, as on a slow screen. `bell`: smeared too, but the middle counts most, as in mpv's filter sphinx. `mix`: mpv's own way, whole
 * frames of the film laid over each other. 30 ms are as strong as Film, 48 ms as mpv's filter over 60 pictures a second. */
const BLURS = [
  { value: 0, name: 'None', open: 0 }, { value: 0.25, name: 'Light', side: 'light blur', open: 0.25 }, { value: 0.5, name: 'Film', side: 'film blur', open: 0.5 },
  { value: 1, name: 'Long', side: 'long blur', open: 1 }, { value: -1, name: 'Slow screen', side: 'slow screen', fade: true },
]
const SPHINX = [
  { value: 2, name: '30 ms', side: 'sphinx, 30 ms', open: 0.7275, bell: true }, { value: 3, name: '48 ms', side: 'sphinx, 48 ms', open: 1.1442, bell: true },
  { value: -2, name: 'As in mpv', mix: true },
]
const blurOf = ({ blur }) => [...BLURS, ...SPHINX].find(({ value }) => value === blur)
// 40 ms from a tenth of the change to nine tenths of it, as the response of a screen is measured
const FADE = 40 / Math.log(9)
const W = 1920, H = 1080
/** Drawings that wait on the card, and the rest at the end of a scene, in film frames */
const RING = 12, AHEAD = 8, REST = 14

const one = (selector) => document.querySelector(selector)
const stage = one('.stage'), canvas = one('canvas'), wipe = one('.wipe'), readout = one('.readout')
const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' })
if (!gl || typeof VideoDecoder === 'undefined') {
  one('.compare').innerHTML = '<p class="problem">This page needs a current Chrome, Edge, Safari or Firefox on a computer.</p>'
  throw new Error('No WebGL 2 or no VideoDecoder')
}

// ---- the picture
const VERTEX = `#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0, 0.0, 1.0); }`
// The nearest drawing, moved along the path with Lanczos over 8 x 8 pixels. The strip that the move uncovers comes from the drawing on
// the other side of the instant.
const MOVE = `#version 300 es
precision highp float;
uniform sampler2D drawing[2];
uniform vec2 shift[2];
uniform ivec2 base[2];
uniform float wx[16], wy[16];
out vec4 colour;
const ivec2 LAST = ivec2(${W - 1}, ${H - 1});
vec3 read(sampler2D s, int which, ivec2 at) {
  vec3 sum = vec3(0.0);
  for (int j = 0; j < 8; j++) {
    float down = wy[8 * which + j];
    if (down == 0.0) continue;
    vec3 line = vec3(0.0);
    for (int i = 0; i < 8; i++) {
      float right = wx[8 * which + i];
      if (right != 0.0) line += right * texelFetch(s, clamp(at + base[which] + ivec2(i - 3, j - 3), ivec2(0), LAST), 0).rgb;
    }
    sum += down * line;
  }
  return sum;
}
void main() {
  ivec2 at = ivec2(gl_FragCoord.x, float(LAST.y) + 1.0 - gl_FragCoord.y);
  vec2 p = vec2(at) + shift[0];
  bool shown = all(greaterThanEqual(p, vec2(-1e-3))) && all(lessThanEqual(p, vec2(LAST) + 1e-3));
  colour = vec4(clamp(shown ? read(drawing[0], 0, at) : read(drawing[1], 1, at), 0.0, 1.0), 1.0);
}`
/** Where mpv's filter sphinx ends, in film frames: its first zero */
const RADIUS = 1.4302966531242027
const sphinx = (x) => Math.abs(x) >= RADIUS ? 0 : x === 0 ? 1 : 3 * (Math.sin(Math.PI * x) - Math.PI * x * Math.cos(Math.PI * x)) / (Math.PI * x) ** 3
// The mean of the picture along the way of the camera while the shutter is open, in light and not in codes.
const SMEAR = `#version 300 es
precision highp float;
uniform sampler2D picture;
uniform vec2 from, to;
uniform int count;
uniform bool bell;
out vec4 colour;
const vec2 SIZE = vec2(${W}, ${H});
float weigh(float u) {
  float x = 3.14159265 * ${RADIUS} * (2.0 * u - 1.0);
  return !bell || abs(x) < 1e-2 ? 1.0 : 3.0 * (sin(x) - x * cos(x)) / (x * x * x);
}
void main() {
  vec3 light = vec3(0.0);
  float all_ = 0.0;
  for (int i = 0; i < count; i++) {
    float u = (float(i) + 0.5) / float(count), w = weigh(u);
    vec2 q = gl_FragCoord.xy + mix(from, to, u);
    if (any(lessThan(q, vec2(0.5))) || any(greaterThan(q, SIZE - 0.5))) continue;
    vec3 c = texture(picture, q / SIZE).rgb;
    light += w * c * c;
    all_ += w;
  }
  colour = vec4(sqrt(light / max(all_, 1e-3)), 1.0);
}`
// Up to three frames of the film over each other, in light.
const MIX = `#version 300 es
precision highp float;
uniform sampler2D drawing[3];
uniform float part[3];
out vec4 colour;
void main() {
  ivec2 at = ivec2(gl_FragCoord.x, ${H}.0 - gl_FragCoord.y);
  vec3 a = texelFetch(drawing[0], at, 0).rgb, b = texelFetch(drawing[1], at, 0).rgb, c = texelFetch(drawing[2], at, 0).rgb;
  colour = vec4(sqrt(part[0] * a * a + part[1] * b * b + part[2] * c * c), 1.0);
}`
const COPY = `#version 300 es
precision highp float;
uniform sampler2D picture;
out vec4 colour;
void main() { colour = texelFetch(picture, ivec2(gl_FragCoord.xy), 0); }`

const programOf = (source, names) => {
  const program = gl.createProgram()
  for (const [type, text] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, source]]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, text)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program))
  return { program, at: Object.fromEntries(names.map((name) => [name, gl.getUniformLocation(program, name)])) }
}
const move = programOf(MOVE, ['drawing', 'shift', 'base', 'wx', 'wy'])
const smear = programOf(SMEAR, ['picture', 'from', 'to', 'count', 'bell'])
const mixed = programOf(MIX, ['drawing', 'part'])
const copy = programOf(COPY, ['picture'])
gl.useProgram(move.program)
gl.uniform1iv(move.at.drawing, [0, 1])
gl.useProgram(mixed.program)
gl.uniform1iv(mixed.at.drawing, [0, 1, 2])

const textureOf = (format, filter) => {
  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texStorage2D(gl.TEXTURE_2D, 1, format, W, H)
  for (const [name, value] of [[gl.TEXTURE_MIN_FILTER, filter], [gl.TEXTURE_MAG_FILTER, filter], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, name, value)
  return texture
}
const targetOf = (format) => {
  const texture = textureOf(format, gl.LINEAR), buffer = gl.createFramebuffer()
  gl.bindFramebuffer(gl.FRAMEBUFFER, buffer)
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0)
  return { texture, buffer }
}
// Half floats, or a fade in codes of 8 bits stops a little before its end
const fine = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float') ? gl.RGBA16F : gl.RGBA8
const drawings = Array.from({ length: RING }, () => ({ texture: textureOf(gl.RGBA8, gl.NEAREST), at: -1 }))

const sinc = (x) => x === 0 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x)
const weights = (d) => {
  const whole = Math.floor(d + 1e-7), part = d - whole < 1e-4 ? 0 : d - whole
  const w = Array.from({ length: 8 }, (_, i) => {
    const x = part - (i - 3)
    if (part === 0) return x === 0 ? 1 : 0
    return Math.abs(x) < 4 ? sinc(x) * sinc(x / 4) : 0
  })
  const sum = w.reduce((a, b) => a + b)
  return { whole, w: w.map((v) => v / sum) }
}

/** Where the camera stands, in pixels, at a time in film frames. Beyond the ends it goes on as it moved there. */
const wayAt = (way, time) => {
  const last = way.length / 2 - 1, x = 10 * time, j = Math.min(last - 1, Math.max(0, Math.floor(x))), part = x - j
  return [0, 1].map((axis) => way[2 * j + axis] + part * (way[2 * j + 2 + axis] - way[2 * j + axis]))
}

let film
/** Draw the picture at a time in tenths of a film frame into `target`, on the columns from x0 to x1. False while a drawing is missing. */
const drawMoved = (loop, tenth, target, x0, x1) => {
  const { count, way } = film.scene, n = Math.min(count - 1, Math.floor((tenth + 5) / 10)), side = Math.sign(tenth - 10 * n), camera = wayAt(way, tenth / 10)
  const both = [n, Math.min(count - 1, Math.max(0, n + side))], slots = both.map((f) => drawings[(loop * count + f) % RING])
  if (both.some((f, i) => slots[i].at !== loop * count + f)) return false
  const wx = [], wy = [], base = [], shift = []
  both.forEach((f, unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit)
    gl.bindTexture(gl.TEXTURE_2D, slots[unit].texture)
    const dx = way[20 * f] - camera[0], dy = way[20 * f + 1] - camera[1], x = weights(dx), y = weights(dy)
    wx.push(...x.w)
    wy.push(...y.w)
    base.push(x.whole, y.whole)
    shift.push(dx, dy)
  })
  gl.useProgram(move.program)
  gl.uniform1fv(move.at.wx, wx)
  gl.uniform1fv(move.at.wy, wy)
  gl.uniform2iv(move.at.base, base)
  gl.uniform2fv(move.at.shift, shift)
  gl.bindFramebuffer(gl.FRAMEBUFFER, target)
  gl.scissor(x0, 0, x1 - x0, H)
  gl.drawArrays(gl.TRIANGLES, 0, 3)
  return true
}
/** Draw what mpv shows at a time in film frames: each frame of the film counts by its distance. False while one is missing. */
const drawMixed = (loop, time, x0, x1) => {
  const { count } = film.scene, whole = Math.floor(time)
  const near = [-1, 0, 1, 2].map((n) => whole + n).filter((n) => n >= 0 && n < count && sphinx(n - time) > 0), parts = near.map((n) => sphinx(n - time))
  const slots = near.map((n) => drawings[(loop * count + n) % RING]), all = parts.reduce((a, b) => a + b)
  if (near.some((n, i) => slots[i].at !== loop * count + n)) return false
  for (let unit = 0; unit < 3; unit++) {
    gl.activeTexture(gl.TEXTURE0 + unit)
    gl.bindTexture(gl.TEXTURE_2D, (slots[unit] ?? slots[0]).texture)
  }
  gl.useProgram(mixed.program)
  gl.uniform1fv(mixed.at.part, [0, 1, 2].map((i) => (parts[i] ?? 0) / all))
  gl.bindFramebuffer(gl.FRAMEBUFFER, null)
  gl.scissor(x0, 0, x1 - x0, H)
  gl.drawArrays(gl.TRIANGLES, 0, 3)
  return true
}
const drawFrom = ({ program, at }, texture, target, x0, x1, set) => {
  gl.useProgram(program)
  gl.activeTexture(gl.TEXTURE0)
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.uniform1i(at.picture, 0)
  set?.(at)
  gl.bindFramebuffer(gl.FRAMEBUFFER, target)
  gl.scissor(x0, 0, x1 - x0, H)
  gl.drawArrays(gl.TRIANGLES, 0, 3)
}
gl.enable(gl.SCISSOR_TEST)
gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA)

const sides = [{ rate: 60, blur: 0 }, { rate: 30, blur: 0.5 }]
/** Bring one side up to `time`, in film frames. A side draws only when its picture changes, or while it fades. */
const drawSide = (side, loop, time, x0, x1, passed) => {
  if (x0 >= x1) return true
  const { way, count } = film.scene, { open, bell, mix } = blurOf(side), tenth = mix ? 10 * time : instant(time, side.rate, count)
  const key = [film.scene.id, loop, tenth, side.rate, side.blur, x0, x1].join(), fresh = key !== side.drawn
  if (mix) {
    side.run = undefined
    if (!fresh) return true
    if (!drawMixed(loop, time, x0, x1)) return false
  } else if (open !== undefined) {
    side.run = undefined
    if (!fresh) return true
    const now = tenth / 10, [here, before, after] = [now, now - open / 2, now + open / 2].map((t) => wayAt(way, t))
    const from = [here[0] - before[0], before[1] - here[1]], to = [here[0] - after[0], after[1] - here[1]], length = Math.hypot(to[0] - from[0], to[1] - from[1])
    if (length < 0.05) {
      if (!drawMoved(loop, tenth, null, x0, x1)) return false
    } else {
      side.work ??= targetOf(gl.RGBA8)
      const reach = Math.ceil(length) + 1
      if (!drawMoved(loop, tenth, side.work.buffer, Math.max(0, x0 - reach), Math.min(W, x1 + reach))) return false
      drawFrom(smear, side.work.texture, null, x0, x1, (at) => {
        gl.uniform2fv(at.from, from)
        gl.uniform2fv(at.to, to)
        gl.uniform1i(at.count, Math.min(64, Math.ceil(length) + 1))
        gl.uniform1i(at.bell, bell ? 1 : 0)
      })
    }
  } else {
    side.work ??= targetOf(gl.RGBA8)
    side.light ??= targetOf(fine)
    if (fresh && !drawMoved(loop, tenth, side.work.buffer, x0, x1)) return false
    // A new scene, a new round and new settings begin with a whole picture.
    const run = [film.scene.id, loop, side.rate, x0, x1].join()
    gl.enable(gl.BLEND)
    gl.blendColor(0, 0, 0, run === side.run ? 1 - Math.exp(-passed / FADE) : 1)
    side.run = run
    drawFrom(copy, side.work.texture, side.light.buffer, x0, x1)
    gl.disable(gl.BLEND)
    drawFrom(copy, side.light.texture, null, x0, x1)
  }
  if (fresh) shown.push({ side: sides.indexOf(side), loop, tenth, at: performance.now() })
  side.drawn = key
  return true
}
const shown = []
shown.push = function (entry) {
  if (this.length > 20000) this.splice(0, 10000)
  return Array.prototype.push.call(this, entry)
}

// ---- the drawings: one stream of H.264, decoded a little ahead, again and again
const unitsOf = (bytes) => {
  const starts = []
  for (let i = 0; i + 4 < bytes.length; i++) if (bytes[i] === 0 && bytes[i + 1] === 0 && bytes[i + 2] === 0 && bytes[i + 3] === 1 && bytes[i + 4] === 9) starts.push(i)
  return starts.map((from, i) => bytes.subarray(from, starts[i + 1]))
}
const loaded = new Map()
const load = (scene) => {
  if (!loaded.has(scene)) loaded.set(scene, fetch(`${scene.id}.h264`).then(async (answer) => {
    if (!answer.ok) throw new Error(`${scene.id} did not load`)
    return unitsOf(new Uint8Array(await answer.arrayBuffer()))
  }).catch((error) => { loaded.delete(scene); throw error }))
  return loaded.get(scene)
}
const feed = () => {
  const { decoder, units } = film
  if (!units) return
  while (film.next <= film.now + AHEAD && decoder.decodeQueueSize < 4) {
    const n = film.next % units.length
    decoder.decode(new EncodedVideoChunk({ type: n ? 'delta' : 'key', timestamp: 1000 * film.next, data: units[n] }))
    film.next++
  }
}
const choose = async (scene) => {
  film?.decoder.close()
  for (const drawing of drawings) drawing.at = -1
  const mine = film = { scene, next: 0, now: 0 }
  ticks = 0
  mine.decoder = new VideoDecoder({
    output: (frame) => {
      if (film !== mine) return frame.close()
      const at = Math.round(frame.timestamp / 1000), slot = drawings[at % RING]
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, slot.texture)
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, frame)
      slot.at = at
      frame.close()
      feed()
    },
    error: (error) => { if (film === mine) readout.textContent = `The video could not be decoded. ${error.message}` },
  })
  mine.decoder.configure({ codec: 'avc1.640029', codedWidth: W, codedHeight: H, optimizeForLatency: true })
  mine.decoder.ondequeue = () => { if (film === mine) feed() }
  controls()
  try {
    const units = await load(scene)
    if (units.length !== scene.count) throw new Error(`${units.length} drawings`)
    if (film !== mine) return
    mine.units = units
    feed()
  } catch (error) { if (film === mine) readout.textContent = `The scene did not load. ${error.message}` }
}

// ---- the clock: whole refreshes of the screen, so that no picture stays longer than its neighbour where the screen allows it
const COMMON = [50, 60, 72, 75, 85, 90, 100, 120, 144, 160, 165, 170, 180, 200, 240, 280, 300, 360, 480, 500, 540]
const recent = []
let held, lastTick, refresh = 0, step = 0, ticks = 0, told = 0, playing = !matchMedia('(prefers-reduced-motion: reduce)').matches
const measure = (now) => {
  const gap = lastTick === undefined ? 0 : now - lastTick
  lastTick = now
  if (!(gap > 0) || gap > 1000) { recent.length = 0; return 0 }
  recent.push(gap)
  if (recent.length > 960) recent.shift()
  const sorted = recent.slice(-120).sort((a, b) => a - b), usual = sorted[sorted.length >> 1]
  let time = 0, count = 0
  for (const g of recent) { time += g; count += Math.max(1, Math.round(g / usual)) }
  refresh = 1000 * count / time
  refresh = COMMON.find((c) => Math.abs(refresh / c - 1) < 0.01) ?? refresh
  const next = 24 / refresh
  if (!(Math.abs(next / step - 1) < 0.005)) {
    ticks = Math.round(ticks * step / next) || 0
    step = next
  }
  return Math.max(1, Math.round(gap * refresh / 1000))
}
/** The picture for a place in the film, in tenths of a film frame. As in the player, at 60 a second on a faster screen no picture outlasts
 * its own drawing: the drawings have three pictures and two in turn. Else every picture stays equally long. */
const instant = (time, rate, count) => {
  const n = Math.floor(time + 0.5), x = 10 * (time - n), each = 240 / rate
  const tenth = rate === 60 && refresh > 90 ? 10 * n + (n % 2 ? (x < 0 ? -2 : 2) : x < -2 ? -4 : x < 2 ? 0 : 4) : Math.floor(10 * time / each + 0.5) * each
  return Math.min(10 * (count - 1), Math.max(0, tenth))
}
const tick = (now) => {
  requestAnimationFrame(tick)
  const before = lastTick ?? now, passed = measure(now)
  if (!film || !step) return
  const { count } = film.scene, length = count - 1 + REST, next = ticks + (playing ? passed : 0)
  // A fifth of a refresh keeps the instants away from the edge between two pictures.
  const place = held ?? (next + 0.2) * step, loop = Math.floor(place / length), time = Math.min(count - 1, place - loop * length)
  const value = Number(wipe.value), edge = value === 0 ? 0 : value === 100 ? W : Math.round(W * edgeOf(value))
  film.now = loop * count + Math.floor(time)
  feed()
  const ready = sides.map((side, i) => drawSide(side, loop, time, i ? edge : 0, i ? W : edge, now - before))
  // The film waits for a drawing that is late.
  if (ready.every(Boolean)) ticks = next
  if (now - told > 500) {
    told = now
    readout.textContent = noteOf()
  }
}
const edgeOf = (value) => { const width = stage.clientWidth; return (22 + (width - 44) * value / 100) / width }
const noteOf = () => {
  if (recent.length < 30) return ''
  const hertz = Math.round(refresh), paced = sides.filter((side) => !blurOf(side).mix), uneven = [...new Set(paced.map((side) => side.rate))].filter((rate) => {
    const each = refresh / rate
    return each > 0.98 && Math.abs(each - Math.round(each)) > 0.03
  }).sort((a, b) => a - b), over = paced.some((side) => side.rate > refresh * 1.02)
  return `Your screen: ${hertz} Hz.${uneven.length ? ` ${uneven.join(' and ')} cannot be even on it.` : ''}${over ? ` It shows only ${hertz} of the 120.` : ''}`
}

// ---- the controls
const nameOf = (side) => {
  const { mix, side: name } = blurOf(side), { rate } = side
  return mix ? 'mpv, sphinx' : `${rate}${name ? `, ${name}` : rate === 24 ? ', the original' : rate === 60 ? ', Cadence today' : ''}`
}
const controls = () => {
  sides.forEach((side, i) => {
    one(i ? '.side.cadence' : '.side.original').textContent = nameOf(side)
    for (const input of document.getElementsByName(`rate${i}`)) {
      input.checked = Number(input.value) === side.rate
      input.disabled = Boolean(blurOf(side).mix)
    }
    for (const input of document.getElementsByName(`blur${i}`)) input.checked = Number(input.value) === side.blur
  })
  for (const [at, button] of [...document.querySelectorAll('.scenes button')].entries()) button.setAttribute('aria-pressed', scenes[at] === film?.scene)
  one('.play').textContent = playing ? 'Pause' : 'Play'
  history.replaceState(null, '', `#${sides.map(({ rate, blur }) => `${rate}/${blur}`).join('/')}/${film?.scene.id ?? ''}`)
  told = 0
}
const place = () => {
  const value = Number(wipe.value)
  stage.style.setProperty('--at', value / 100)
  if (value === 0 || value === 100) stage.dataset.one = value
  else delete stage.dataset.one
}
const choicesOf = (name, legend, options, pick) => {
  const set = document.createElement('fieldset')
  set.append(Object.assign(document.createElement('legend'), { textContent: legend }), ...options.map(([text, value]) => {
    const label = document.createElement('label'), input = Object.assign(document.createElement('input'), { type: 'radio', name, value })
    input.onchange = () => { pick(value); controls() }
    label.append(input, Object.assign(document.createElement('span'), { textContent: text }))
    return label
  }))
  return set
}
document.querySelectorAll('.choices section').forEach((section, i) => section.append(
  choicesOf(`rate${i}`, 'fps', RATES.map((rate) => [rate, rate]), (rate) => { sides[i].rate = rate }),
  ...[['Blur', BLURS], ['Sphinx', SPHINX]].map(([legend, blurs]) => choicesOf(`blur${i}`, legend, blurs.map(({ name, value }) => [name, value]), (blur) => { sides[i].blur = blur })),
))
one('.scenes').append(...scenes.map((scene) => {
  const button = Object.assign(document.createElement('button'), { type: 'button' }), picture = Object.assign(new Image(320, 180), { src: `${scene.id}.jpg`, alt: '' })
  button.append(picture, scene.title)
  button.onclick = () => choose(scene)
  return button
}))
one('.play').onclick = () => { playing = !playing; held = undefined; controls() }
one('.full').onclick = () => document.fullscreenElement ? document.exitFullscreen() : one('.compare').requestFullscreen()
document.onfullscreenchange = () => { one('.full').textContent = document.fullscreenElement ? 'Leave full screen' : 'Full screen' }
wipe.oninput = place
let was
wipe.onpointerdown = () => { was = wipe.value }
wipe.onpointercancel = () => {
  wipe.value = was
  place()
}

const asked = location.hash.slice(1).split('/')
sides.forEach((side, i) => {
  const [rate, blur] = [Number(asked[2 * i]), Number(asked[2 * i + 1])]
  if (RATES.includes(rate) && blurOf({ blur })) Object.assign(side, { rate, blur })
})
window.compare = {
  shown, sides, state: () => ({ refresh, ticks, film: film.scene.id }),
  /** Stand still at a time of the next round, in film frames. */
  hold: (time) => { held = (Math.floor(ticks * step / (film.scene.count - 1 + REST)) + 1) * (film.scene.count - 1 + REST) + time; playing = false; controls() },
}
place()
choose(scenes.find(({ id }) => id === asked[4]) ?? scenes[0])
requestAnimationFrame(tick)
