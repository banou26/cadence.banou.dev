{
  // Five seconds of Frieren, 120 frames of 1920 by 1080, in which the wall behind her goes 15.482 pixels to the left with each frame. Everything is drawn in the pixels of that wall.
  const WIDE = 1920, HIGH = 1080, SPEED = 15.482, WALL = 3762
  const TILES = Array.from({ length: 20 }, (_, i) => Math.round(i * 119 / 19))
  // The frames from the 60th on that have a new drawing of the people: media/how-00.webp and so on.
  const DRAWN = [60, 63, 66, 69, 70, 72, 75, 78, 81, 84, 87, 90, 93, 96, 99, 102, 105, 108, 111, 114, 117, 118]
  // Spots that were followed through the scene, in each of the 20 frames: those of the wall, and those of the people. In pixels of a picture of 640 by 360.
  const SPOTS = [[[101,129,412,32,620,62,231,106,413,145,211,308,145,237,561,128,344,345,593,307,232,219,607,215,47,238,192,36,101,32,292,81,84,308,337,240,296,306,296,172],[553,270,482,200,481,252,410,219,491,352,426,285]],[[70,129,381,32,589,62,200,106,382,145,607,137,616,270,180,308,114,237,530,128,313,345,201,219,16,238,161,36,70,32,261,81,53,308,306,240,265,306,265,172],[553,258,482,187,479,240,410,207,491,339,425,273]],[[34,129,345,32,553,62,164,106,346,145,571,137,144,308,78,237,494,128,277,345,343,308,600,344,165,219,345,234,125,36,34,32,225,81,17,308,270,240,229,306,229,172],[553,270,482,200,480,252,410,219,491,352,426,285]],[[609,37,314,32,522,62,606,173,133,106,315,145,540,137,113,308,47,237,246,345,312,308,569,344,134,219,314,234,94,36,194,81,239,240,198,306,198,172],[553,258,481,187,480,240,409,207,491,339,425,273]],[[578,37,283,32,491,62,575,173,102,106,284,145,509,137,345,273,82,308,16,237,432,128,215,345,281,308,538,344,103,219,283,234,603,308,605,118,63,36,163,81,208,240,167,306,167,172,370,176,624,230],[553,270,482,200,481,252,410,219,491,352,425,285]],[[547,37,252,32,460,62,71,106,253,145,314,273,51,308,401,128,184,345,250,308,359,345,72,219,252,234,572,308,574,118,32,36,132,81,177,240,136,306,136,172,339,176,593,230],[553,258,482,187,479,240,410,207,491,339,425,273]],[[511,37,216,32,424,62,35,106,217,145,610,267,442,137,278,273,15,308,612,40,349,224,365,128,148,345,214,308,615,137,323,345,36,219,216,234,605,345,538,118,96,81,141,240,100,306,100,172,303,176],[553,270,482,200,480,252,410,219,491,352,425,285]],[[480,37,185,32,393,62,186,145,247,273,581,40,318,224,334,128,117,345,183,308,584,137,292,345,185,234,574,345,507,118,65,81,110,240,69,306,69,172,272,176],[553,258,481,187,480,240,409,207,491,339,425,273]],[[449,37,154,32,362,62,155,145,380,137,216,273,550,40,287,224,303,128,86,345,152,308,553,137,261,345,335,307,349,215,601,223,154,234,601,307,543,345,476,118,34,81,79,240,38,306,38,172,241,176],[553,270,482,200,481,252,410,218,491,352,425,285]],[[418,37,123,32,331,62,124,145,627,174,349,137,185,273,358,270,519,40,256,224,272,128,55,345,121,308,230,345,304,307,318,215,123,234,570,307,445,118,48,240,210,176],[553,258,482,187,479,239,410,209,491,339,425,272]],[[382,37,87,32,295,62,379,173,88,145,612,268,591,174,313,137,149,273,322,270,483,40,220,224,236,128,19,345,85,308,194,345,342,344,268,307,282,215,87,234,409,118,12,240,174,176],[555,260,484,190,482,242,411,216,493,342,427,275]],[[351,37,56,32,264,62,348,173,612,61,57,145,282,137,118,273,291,270,626,223,452,40,189,224,205,128,54,308,163,345,311,344,237,307,251,215,56,234,378,118,608,134,143,176],[550,260,479,190,478,242,406,217,488,342,422,275]],[[320,37,25,32,233,62,317,173,581,61,26,145,251,137,87,273,260,270,595,223,421,40,158,224,174,128,23,308,424,137,601,312,132,345,280,344,206,307,220,215,25,234,345,308,347,118,577,134,112,176,366,230],[555,260,484,190,482,242,412,216,493,342,427,275]],[[289,37,202,62,286,173,550,61,220,137,608,138,56,273,229,270,390,40,127,224,143,128,393,137,570,312,101,345,249,344,175,307,189,215,314,308,316,118,546,134,81,176,335,230],[550,260,479,190,476,241,408,217,488,342,422,275]],[[253,37,166,62,250,173,514,61,352,267,611,218,184,137,572,138,20,273,193,270,610,341,354,40,91,224,107,128,357,137,65,345,597,40,213,344,139,307,153,215,347,345,278,308,280,118,45,176,299,230],[555,260,484,190,482,242,411,216,493,342,427,275]],[[222,37,135,62,219,173,483,61,321,267,580,218,153,137,541,138,162,270,579,341,323,40,76,128,326,137,566,40,182,344,122,215,603,280,316,345,247,308,249,118,268,230],[550,260,77,240,53,236,479,190,478,242,406,216,488,342,422,275,17,81,30,252,59,232,44,189,30,27,569,196]],[[191,37,188,173,452,61,290,267,616,92,122,137,548,341,292,40,295,137,535,40,343,223,343,307,624,243,285,345,218,118,448,134,237,230],[555,260,161,198,167,226,424,156,484,190,482,242,411,216,19,264,493,342,427,275,59,78,77,287,74,342,9,82,83,201,73,151,115,74,138,19,573,195,24,18,398,354,504,140]],[[73,62,421,61,585,92,369,174,621,307,504,40,593,243,417,134],[550,260,225,196,239,301,419,156,479,190,476,241,408,217,87,261,256,350,191,75,488,342,267,82,422,275,178,153,231,137]],[[37,62,385,61,549,92,333,174,601,41,585,307,625,177,468,40,381,134],[555,260,224,188,235,293,416,161,484,190,482,242,411,216,133,255,253,342,191,67,493,342,267,74,45,261,427,275,177,144,234,129]],[[93,37,354,61,518,92,302,174,570,41,412,138,594,177,437,40,612,96,350,134],[550,260,219,196,227,302,411,162,479,190,478,242,406,216,137,256,245,350,187,75,488,342,263,82,61,264,422,275,174,152,230,137]]]
  const bench = document.querySelector('.bench'), canvas = bench.querySelector('canvas'), pen = canvas.getContext('2d'), told = [...bench.querySelectorAll('.told li')], slider = document.querySelector('.apart'), run = document.querySelector('.run')
  // The slider stands for 21.3 seconds. BEGINS says when each title comes, and the last picture rests before it all starts again.
  const TAKES = 21.3, RESTS = 1.6, BEGINS = [0, 2.7, 6.5, 9.2, 13.4, 17.4]
  const ease = (x, from, to) => { const t = Math.min(1, Math.max(0, (x - from) / (to - from))); return t * t * (3 - 2 * t) }
  const mix = (a, b, t) => a + (b - a) * t
  let wall, pieces, people, drawings, ready = false

  /** Picture i of a sheet of five by four, drawn w wide at x and y. */
  const tile = (sheet, i, x, y, w) => {
    const a = sheet.naturalWidth / 5, b = sheet.naturalHeight / 4
    pen.drawImage(sheet, i % 5 * a, Math.floor(i / 5) * b, a, b, x, y, w, w * 9 / 16)
  }
  const dots = (list, x, y, k, colour) => {
    pen.fillStyle = colour
    pen.beginPath()
    for (let i = 0; i < list.length; i += 2) {
      pen.moveTo(x + list[i] * k, y + list[i + 1] * k)
      pen.arc(x + list[i] * k, y + list[i + 1] * k, Math.max(1.6, 5 * k), 0, 7)
    }
    pen.fill()
  }

  const draw = (t) => {
    const W = canvas.width, H = canvas.height, small = W / WALL, lies = (H - HIGH * small) / 2
    pen.globalAlpha = 1
    pen.clearRect(0, 0, W, H)
    if (!ready) return
    const whole = ease(t, 12.2, 12.9)
    if (whole < 1) {
      const w = 0.185 * W, gap = 0.0125 * W, top = (H - 4 * w * 9 / 16 - 3 * gap) / 2, gone = ease(t, 6.8, 7.7), lit = ease(t, 7.1, 7.9)
      TILES.forEach((n, i) => {
        const comes = ease(t, 0.1 + i * 0.06, 0.5 + i * 0.06), seen = ease(t, 3 + i * 0.1, 3.3 + i * 0.1), goes = ease(t, 9.5 + i * 0.1, 10.4 + i * 0.1)
        if (!comes) return
        const size = mix(w, WIDE * small, goes), x = mix(gap + i % 5 * (w + gap), n * SPEED * small, goes), y = mix(top + Math.floor(i / 5) * (w * 9 / 16 + gap), lies, goes) + (1 - comes) * gap
        pen.globalAlpha = comes
        tile(pieces, i, x, y, size)
        pen.globalAlpha = 0.62 * seen * (1 - lit)
        pen.fillStyle = '#141516'
        pen.fillRect(x, y, size, size * 9 / 16)
        pen.globalAlpha = seen * (1 - ease(t, 8, 8.6))
        dots(SPOTS[i][0], x, y, size / 640, '#8fd0ae')
        pen.globalAlpha = comes * (1 - gone)
        tile(people, i, x, y, size)
        pen.globalAlpha = seen * (1 - gone)
        dots(SPOTS[i][1], x, y, size / 640, '#ff5a45')
      })
    }
    if (!whole) return
    // From here on one camera looks at the long wall: first at all of it, then at what the film shows of it.
    const near = ease(t, 17.5, 18.7), n = t < 17.4 ? Math.floor(60 * Math.min(1, Math.max(0, (t - 14.4) / 2.9))) : 60 + 59 * Math.min(1, Math.max(0, (t - 18.8) / 2.46))
    const k = small * (WALL / WIDE) ** near, middle = n * SPEED + WIDE / 2, x = mix(middle * small, W / 2, near) - middle * k, y = H / 2 - HIGH / 2 * k, left = x + n * SPEED * k
    pen.globalAlpha = whole
    pen.drawImage(wall, x, y, WALL * k, HIGH * k)
    const back = ease(t, 13.6, 14.3)
    pen.globalAlpha = back
    if (n < 60) tile(people, TILES.findLastIndex((m) => m <= n), left, y, WIDE * k)
    else pen.drawImage(drawings[DRAWN.findLastIndex((m) => m <= n)], left, y, WIDE * k, HIGH * k)
    pen.globalAlpha = 0.6 * back * (1 - near)
    pen.fillStyle = '#141516'
    pen.fillRect(x, y, left - x, HIGH * k)
    pen.fillRect(left + WIDE * k, y, WALL * k, HIGH * k)
    pen.globalAlpha = back * (1 - near)
    pen.strokeStyle = '#fff'
    pen.lineWidth = W / 450
    pen.strokeRect(left, y, WIDE * k, HIGH * k)
  }

  let at
  const show = () => {
    const t = slider.value * TAKES / 100, now = BEGINS.findLastIndex((begins) => t >= begins)
    if (now !== at) {
      at = now
      told.forEach((title, i) => title.classList.toggle('now', i === now))
      slider.setAttribute('aria-valuetext', told[now].textContent)
    }
    draw(t)
  }
  // It runs by itself while it is in view, over and over, until somebody stops it or takes the slider.
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  let wanted = !still, seen = false, frame, from
  const step = (now) => {
    from ??= now / 1000 - (slider.value < 100 ? slider.value * TAKES / 100 : 0)
    slider.value = Math.min(100, 100 * ((now / 1000 - from) % (TAKES + RESTS)) / TAKES)
    show()
    frame = requestAnimationFrame(step)
  }
  const go = () => {
    cancelAnimationFrame(frame)
    from = undefined
    run.textContent = wanted ? 'Pause' : 'Play'
    if (wanted && seen && ready) frame = requestAnimationFrame(step)
  }
  run.onclick = () => {
    wanted = !wanted
    go()
  }
  slider.oninput = () => {
    wanted = false
    go()
    show()
  }
  new ResizeObserver(() => {
    canvas.width = Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio))
    canvas.height = Math.round(canvas.width * 9 / 16)
    show()
  }).observe(canvas)
  new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting
    go()
  }, { threshold: 0.3 }).observe(bench)
  // Its pictures come when the section is near.
  const near = new IntersectionObserver(async ([entry]) => {
    if (!entry.isIntersecting) return
    near.disconnect()
    const picture = async (name) => {
      const image = Object.assign(new Image(), { src: `media/how-${name}.webp` })
      await image.decode()
      return image
    }
    [wall, pieces, people, ...drawings] = await Promise.all(['wall', 'pieces', 'people', ...DRAWN.map((_, i) => String(i).padStart(2, '0'))].map(picture))
    ready = true
    show()
    go()
  }, { rootMargin: '900px' })
  near.observe(bench)
  if (still) slider.value = 72
}
