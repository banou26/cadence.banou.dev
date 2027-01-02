# cadence.banou.dev

The page at [cadence.banou.dev](https://cadence.banou.dev/): camera moves of real scenes before and after Cadence, and what it does.
Plain HTML, CSS and JavaScript without a build. GitHub Pages serves `main`, so a push is the deploy.

- `scenes.js` has one row for each picture of a scene: the film's frame, where the original stands and where Cadence puts it. The
  numbers come from the player's own decision, the pictures from the released version, played in Chromium.
- `media/` has two films for each scene: the original at its own 24 frames a second, so that a screen shows it as evenly as it can,
  and Cadence at 60. The main demo uses these videos at its default settings, with motion blur off.
- Other settings load [Cadence](https://github.com/banou26/cadence) alpha.36 on demand.
  `live.js` uses `fragments.js` to feed the same compressed video to the player and the WebGPU worker.
  These showcase clips use Keep. The source video plays underneath the worker's pictures.
  At startup, on a missed deadline or when WebGPU is unavailable, the matching original
  drawing stays visible. The library still defaults to Auto.
- Analysis speed is the clip duration divided by the time from starting the worker through the
  decision for the last drawing. It includes worker startup and decoding. Loading the clip, display
  refresh and playback speed are separate. **Measure speed** runs that check for the default
  settings while the 60 fps video stays on screen.
- During paused inspection, `preview.js` shows a labeled, reduced-resolution preview of selected
  pictures using the recorded camera path and approximate blur.
- A link such as [48 fps with Light blur](https://cadence.banou.dev/#fps=48&blur=light&clip=fm02-1089)
  opens that comparison. The original keeps its own frame rate. Reset returns to the standard videos,
  including on browsers without WebGPU.
- `how.js` draws how a picture is made, on one canvas: the frames of a scene, the long background that they show together, and the
  characters back on top of it. Its pictures are `media/how-*.webp`.
- `compare/` lets a viewer set the pictures a second and the motion blur of both sides. It draws the film's frames itself, along the
  way that Cadence measured: one H.264 stream a scene, WebCodecs and WebGL 2. No page links to it.
- The scenes belong to their owners, who are named on the page. Write to me@banou.dev about a scene.
- The font is Zen Kaku Gothic New, Latin letters only (`fonts/OFL.txt`).

The repository keeps one commit, which each change replaces.
