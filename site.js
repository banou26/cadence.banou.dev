const RATE = 60_000 / 1001
const ROWS = 15
const one = (selector) => document.querySelector(selector)
const stage = one('.stage'), before = one('.before'), after = one('.after'), wipe = one('.wipe'), play = one('.play')
let scene, wanted = false, output = 0, again

const place = () => {
  const value = Number(wipe.value), alone = value === 0 || value === 100
  stage.style.setProperty('--at', value / 100)
  if (alone) stage.dataset.one = value
  else delete stage.dataset.one
  for (const view of document.getElementsByName('view')) view.checked = Number(view.value) === value || (!alone && view.value === '50')
}

const speed = () => Number(one('[name=speed]:checked').value)
const slow = () => !wanted || speed() < 0.5
const show = () => {
  const [original, film, cadence] = scene.rows[Math.min(scene.rows.length - 1, Math.floor(output * 60 / fps))]
  const frame = !normal() ? Math.min(scene.frames - 1, Math.floor(master().currentTime * 24 / 1.001)) : displayed?.frame ?? original
  const moved = normal() ? cadence - film : displayed?.moved
  const readout = one('.readout')
  play.textContent = wanted ? 'Pause' : 'Play'
  readout.ariaLive = wanted ? 'off' : 'polite'
  const placement = moved == null ? '' : Math.abs(moved) < 0.05 ? ', in place' : `, moved ${moved.toFixed(1)} px`
  readout.textContent = !slow() ? '' : `Frame ${frame + 1} of ${scene.frames}${placement}`
}

const sheet = () => {
  const middle = Math.floor(scene.rows.length / 2)
  const from = scene.rows.findIndex(([, film, cadence], at) => at >= middle && film === cadence)
  const rows = scene.rows.slice(from, from + ROWS), values = rows.flatMap(([, film, cadence]) => [film, cadence])
  const least = Math.min(...values), span = Math.max(...values) - least || 1
  const x = (value) => 150 + (value - least) / span * 280, y = (row) => 40 + row * 24
  const changes = rows.map(([frame], row) => row === 0 || frame !== rows[row - 1][0])
  const last = (row) => { while (row + 1 < rows.length && !changes[row + 1]) row++; return row }
  const line = rows.map(([, , cadence], row) => `${row ? 'L' : 'M'}${x(cadence).toFixed(1)} ${y(row)}`).join('')
  const stairs = rows.map(([, film], row) => `${row ? `V${y(row) - 12}H${x(film).toFixed(1)}V${y(row)}` : `M${x(film).toFixed(1)} ${y(row)}`}`).join('')
  one('.sheet').innerHTML = `<svg viewBox="0 0 440 ${28 + ROWS * 24}" role="img" aria-label="Refresh by refresh the original holds a position for two or three rows and then jumps. Cadence moves the same frame evenly.">
    <text x="0" y="17">Refresh</text><text x="68" y="17">Frame</text><text x="150" y="17">Position of the picture</text>
    ${rows.map(([frame], row) => `<path class="${changes[row] ? 'change' : 'rule'}" d="M0 ${y(row) - 12}H440"/><text x="0" y="${y(row) + 4.5}">${row + 1}</text>${changes[row]
      ? `<text class="number" x="68" y="${y(row) + 4.5}">${frame + 1}</text>${last(row) > row ? `<path class="hold" d="M76 ${y(row) + 11}V${y(last(row)) + 7}"/>` : ''}` : ''}`).join('')}
    <path class="change" d="M0 ${y(ROWS) - 12}H440"/>
    <path class="film" d="${stairs}"/><path class="mark" d="${line}"/>
    ${rows.map(([, film, cadence], row) => `<rect class="film-mark" x="${(x(film) - 4.5).toFixed(1)}" y="${y(row) - 4.5}" width="9" height="9"/><circle class="mark-mark" cx="${x(cadence).toFixed(1)}" cy="${y(row)}" r="4.5"/>`).join('')}
  </svg>`
}

const defaults = one('.defaults'), meter = one('.meter')
const measure = one('.measure')
let adjusted = one('.adjusted')
const paused = one('.paused'), side = one('.side.cadence')
function resetSurface() {
  const blank = adjusted.cloneNode(false)
  blank.hidden = true
  adjusted.replaceWith(blank)
  adjusted = blank
}
const selected = name => one(`[name=${name}]:checked`).value
const pick = (name, value) => {
  for (const option of document.getElementsByName(name)) if (option.value === value) option.checked = true
}
let fps = 60, blur = 'off', active, source, engine, preview, displayed, tick, still, revision = 0
let pending
const normal = () => fps === 60 && blur === 'off'
// In a live comparison the source owns the clock and fills the entire stage.
const single = () => !normal() && !scene.against
const master = () => source || (single() ? before : after)
const streams = () => single() ? [master()] : [master(), before]
const nativeRight = () => `media/${scene.id}-${scene.against && !normal() ? 'original' : 'cadence'}.mp4`
const countAt = () => Math.ceil((engine ? scene.frames / 24 : scene.rows.length / 60) * fps - 1e-9)
const pictureAt = t => Math.min(countAt() - 1, Math.max(0, Math.floor(t * fps / 1.001 + 1e-3)))
// Move past the MP4's 1/24000 s rounding at a source drawing boundary.
const centreTime = () => Math.min((output + 0.5) * 1.001 / fps + 0.0001,
  engine ? scene.frames * 1.001 / 24 - 0.0001 : (scene.rows.length - 0.05) / RATE)

function label() {
  let title = 'Cadence · Video'
  if (!normal()) {
    if (!paused.hidden) title = 'Paused preview · ' + fps + ' fps'
    else if (!adjusted.hidden) title = 'Cadence · ' + (engine?.stats().effectivePictureRate || fps) + ' fps'
    else title = 'Original'
  }
  if (side.textContent !== title) side.textContent = title
}

function refresh() {
  if (tick === undefined && !document.hidden) tick = requestAnimationFrame(paint)
}

// A paused inspection uses the recorded path only within the worker's selected pictures.
function pausedPose(t) {
  const plan = engine.plans().find(p => p.start <= t && t < p.end)
  if (!plan) return null
  const position = t * 24 / 1.001
  if (plan.heldOutputs.length) {
    const rate = plan.effectivePictureRate ?? 60
    const first = frame => Math.max(0, Math.ceil((frame - 0.5) * rate / 24))
    const frame = Math.floor(position)
    const last = frame === scene.frames - 1
    const start = first(frame), end = last ? Math.ceil(scene.frames * rate / 24) : first(frame + 1)
    // As in Cadence's intervalOf, never borrow a slot from another drawing.
    // The first and last drawings divide their own duration evenly.
    const slot = !frame || last
      ? start + Math.floor((position - frame) * (end - start))
      : Math.max(start, Math.min(end - 1, Math.round((position - 0.5) * rate / 24)))
    if (plan.heldOutputs.includes(slot - first(Math.round(plan.start * 24 / 1.001)))) return null
  }
  return position - 0.5
}

function paint() {
  tick = undefined
  if (document.hidden) return
  const video = master()
  const time = video.currentTime
  const k = wanted ? pictureAt(time) : output
  let updateReadout = !wanted || output !== k
  output = k
  if (preview && engine && !wanted && displayed?.index !== k) {
    try {
      const pose = pausedPose(time)
      const value = pose === null ? undefined : preview.draw(k, fps, blur, pose)
      displayed = value ? { ...value, index: k, rate: fps, blur } : undefined
      paused.hidden = !value
      updateReadout = true
    } catch {
      closePreview()
    }
  }
  if (updateReadout && slow()) show()
  if (wanted && !video.paused && !video.ended) {
    if (!single() && Math.abs(video.currentTime - before.currentTime) > 0.08 && !before.seeking) before.currentTime = video.currentTime
    refresh()
  }
  label()
}

function closePreview() {
  still?.abort()
  still = preview = displayed = undefined
  paused.hidden = true
}

function closePicture() {
  cancelAnimationFrame(tick)
  tick = undefined
  closePreview()
  active?.abort()
  pending = active = engine = undefined
  adjusted.hidden = true
  meter.removeAttribute('title')
  measure.disabled = false
  delete stage.dataset.path
}

function videoError() {
  if (!streams().includes(this)) return
  wanted = false
  run()
  one('.compare .title').textContent = scene.title + ' did not load. Choose it again.'
}

function listen(video) {
  video.onerror = videoError
  video.onplaying = video.onseeked = refresh
  video.onended = () => {
    if (master() !== video || !wanted) return
    clearTimeout(again)
    again = setTimeout(() => {
      if (master() !== video || !wanted) return
      output = 0
      seek(0)
      run()
    }, normal() ? 500 : 0)
  }
}
for (const video of [before, after]) listen(video)

function seek(t) {
  for (const video of streams()) video.currentTime = video.duration ? Math.min(t, video.duration) : t
}

// Keep both native videos connected. Reset can seek them even while paused.
function dropSource() {
  if (!source) return
  source.pause()
  const slot = scene.against ? after : before
  slot.className = source.className
  source.remove()
  source.removeAttribute('src')
  source.load()
  source = undefined
  delete stage.dataset.live
}

function swap(video, at) {
  const slot = scene.against ? after : before
  for (const item of streams()) item.pause()
  dropSource()
  source = video
  if (video) {
    video.className = slot.className
    video.poster = slot.poster
    if (scene.against) video.setAttribute('aria-label', after.getAttribute('aria-label'))
    else video.setAttribute('aria-hidden', 'true')
    listen(video)
    slot.className = 'standby'
    slot.after(video)
    stage.dataset.live = scene.against ? 'filter' : 'single'
  }
  const time = Math.min(at, master().duration || at)
  output = pictureAt(time)
  seek(time)
  run()
}

function run() {
  clearTimeout(again)
  const id = ++revision
  for (const video of streams()) {
    video.playbackRate = speed()
    if (wanted) video.play().catch(error => {
      if (id !== revision || error.name === 'AbortError') return
      wanted = false
      run()
    })
    else video.pause()
  }
  if (engine) {
    if (wanted) closePreview()
    else if (!still) void openPreview()
  }
  show()
  refresh()
}

function stop(by) {
  const current = pictureAt(master().currentTime)
  wanted = false
  const count = countAt()
  output = (current + by + count) % count
  run()
  seek(centreTime())
}

function restore() {
  pick('fps', '60')
  pick('blur', 'off')
  configure()
}

async function openPreview() {
  const task = still = new AbortController()
  const signal = task.signal
  const onError = () => {
    if (signal.aborted) return
    closePreview()
  }
  try {
    const { openPicture } = await import('./preview.js')
    if (signal.aborted) return
    const picture = await openPicture(paused, scene, { signal, onFrame: refresh, onError })
    if (signal.aborted) return picture.close()
    preview = picture
    refresh()
  } catch { onError() }
}

function resultSpeed(result) {
  pending = undefined
  const duration = scene.frames * 1.001 / 24
  meter.textContent = 'Analysis ' + result.realtime.toFixed(2) + '× realtime'
  meter.title = `${duration.toFixed(2)} s of video analyzed in ${(result.ms / 1000).toFixed(2)} s on this device. Includes worker startup. Excludes loading the clip, drawing and playback.`
}

async function measureDefault() {
  if (!normal() || measure.disabled) return
  measure.disabled = true
  meter.textContent = 'Measuring…'
  meter.removeAttribute('title')
  pending = measureDefault
  if (document.hidden) return
  const session = active = new AbortController()
  const { signal } = session
  const failed = () => {
    if (signal.aborted) return
    pending = undefined
    meter.textContent = 'Measurement unavailable'
    measure.disabled = false
    session.abort()
  }
  const timeout = setTimeout(failed, 18000)
  signal.addEventListener('abort', () => clearTimeout(timeout), { once: true })
  try {
    const live = await import('./live.js')
    if (signal.aborted) return
    if (!await live.available()) return failed()
    if (signal.aborted) return
    const result = await live.prepare(scene, 60, 'off', document.createElement('canvas'), signal, failed)
    if (signal.aborted) return
    resultSpeed(result)
    measure.disabled = false
    session.abort()
  } catch { failed() }
}
measure.onclick = measureDefault

async function configure() {
  const at = master().currentTime, wasVideo = normal()
  closePicture()
  fps = Number(selected('fps'))
  blur = selected('blur')
  output = pictureAt(at)
  defaults.disabled = normal()
  measure.hidden = !normal()
  stage.toggleAttribute('data-original', single())
  if (scene.against && after.getAttribute('src') !== nativeRight()) after.src = nativeRight()
  if (location.protocol !== 'file:') {
    const url = new URL(location.href)
    if (normal() && !scene.against) {
      if (url.hash.startsWith('#fps=')) url.hash = ''
    } else {
      const params = new URLSearchParams({ fps, blur, clip: scene.id })
      if (scene.against) params.set('against', scene.against)
      url.hash = params
    }
    history.replaceState(null, '', url)
  }
  if (normal()) {
    if (source || !wasVideo) swap(undefined, at)
    meter.textContent = 'Pre-rendered'
    label()
    show()
    refresh()
    return
  }
  if (wasVideo) {
    if (single()) after.pause()
    seek(at)
    run()
  }
  meter.textContent = 'Analyzing scene…'
  label()
  refresh()
  pending = configure
  if (document.hidden) return
  const session = active = new AbortController()
  const { signal } = session
  const unavailable = message => {
    if (signal.aborted) return
    closePicture()
    meter.textContent = message + ' · Original'
    if (source) swap(undefined, master().currentTime)
    label()
  }
  const timeout = setTimeout(() => unavailable('Analysis timed out'), 18000)
  signal.addEventListener('abort', () => clearTimeout(timeout), { once: true })
  try {
    const live = await import('./live.js')
    if (signal.aborted) return
    if (!await live.available()) return unavailable('WebGPU unavailable')
    if (signal.aborted) return
    resetSurface()
    const result = await live.prepare(scene, fps, blur, adjusted, signal, () => unavailable('Cadence unavailable'))
    if (signal.aborted) return
    clearTimeout(timeout)
    engine = result.cadence
    stage.dataset.path = 'worker'
    resultSpeed(result)
    swap(result.video, master().currentTime)
  } catch { if (!signal.aborted) unavailable('Cadence unavailable') }
}

for (const control of document.querySelectorAll('.tune input')) control.onchange = () => {
  if (wipe.value === '100') {
    wipe.value = '50'
    place()
  }
  configure()
}
defaults.onclick = () => restore()
// Analysis pauses in a hidden tab. Restart only unfinished runs so the
// measurement and its timeout never count time away from the page.
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (pending) active?.abort()
    return
  }
  if (pending && (!active || active.signal.aborted)) {
    measure.disabled = false
    pending()
  }
  refresh()
})
window.addEventListener('pagehide', () => {
  clearTimeout(again)
  closePicture()
})

const choose = async (next) => {
  clearTimeout(again)
  closePicture()
  dropSource()
  scene = next
  output = 0
  // An iPhone loads no film before it plays: it says suspend instead.
  const ready = streams().map((video) => new Promise((done) => ['canplaythrough', 'suspend'].forEach((name) => video.addEventListener(name, done, { once: true }))))
  after.poster = before.poster = `media/${scene.id}.jpg`
  after.src = nativeRight()
  before.src = `media/${scene.id}-${scene.against ?? 'original'}.mp4`
  const left = scene.against ? 'Interpolated' : 'Original'
  after.setAttribute('aria-label', `${scene.title}, ${left.toLowerCase()} on the left and with Cadence on the right`)
  wipe.setAttribute('aria-label', `Divider: ${left.toLowerCase()} on its left, Cadence on its right`)
  for (const label of document.querySelectorAll('.left')) label.textContent = left
  one('.compare .title').textContent = `${scene.title}. ${scene.against ? "On the left ffmpeg's minterpolate." : `${scene.kind}, ${Math.round(scene.speed)} px a frame${scene.kind === 'Zoom' ? ' at the corner' : ''}.`}`
  for (const [at, button] of [...document.querySelectorAll('.scenes button')].entries()) button.setAttribute('aria-pressed', scenes[at].id === scene.id)
  for (const credit of document.querySelectorAll('.credits p')) credit.classList.toggle('now', scene.title.startsWith(`${credit.dataset.of},`))
  sheet()
  configure()
  await Promise.all(ready)
  if (scene === next) run()
}

one('.scenes').append(...scenes.filter((each) => !each.against).map((each) => {
  const button = document.createElement('button'), picture = new Image(320, 180)
  button.type = 'button'
  picture.src = `media/${each.id}-small.jpg`
  picture.alt = ''
  button.append(picture, `${each.title.replace(/,.*/, '')}, ${each.kind.toLowerCase()}`)
  button.onclick = () => {
    wanted = true
    choose(each)
  }
  return button
}))

play.onclick = () => {
  if (wanted) return stop(0)
  wanted = true
  if (streams().some(video => video.ended)) seek(0)
  run()
}
one('.back').onclick = () => stop(-1)
one('.on').onclick = () => stop(1)
for (const button of document.getElementsByName('speed')) button.onchange = run
for (const view of document.getElementsByName('view')) view.onchange = () => {
  wipe.value = view.value
  place()
}
wipe.oninput = place
// A finger that scrolls the page over the film first moves the divider.
let was
wipe.onpointerdown = () => { was = wipe.value }
wipe.onpointercancel = () => {
  wipe.value = was
  place()
}
one('.against').onclick = () => {
  wanted = true
  choose(scenes.at(-1))
  one('.compare').scrollIntoView()
}
place()
// Safari brings a page back with its films standing.
onpageshow = ({ persisted }) => {
  if (persisted) { configure(); run() }
}

wanted = !matchMedia('(prefers-reduced-motion: reduce)').matches
const preferences = new URLSearchParams(location.hash.slice(1))
pick('fps', preferences.get('fps'))
pick('blur', preferences.get('blur'))
const matches = scenes.filter(s => s.id === preferences.get('clip'))
choose(matches.find(s => s.against === preferences.get('against')) ?? matches[0] ?? scenes[0])
