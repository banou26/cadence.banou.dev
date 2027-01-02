import tracks from './tracks.js'

// The measured paths have integer knots. Interpolate the inverse corner positions
// with Cadence's cubic slopes, continuing at the end velocities during exposure.
const poseAt = (path, time) => {
  const last = path.length - 1
  const n = Math.max(0, Math.min(last - 1, Math.floor(time)))
  const a = path[n], b = path[n + 1], size = a.length / 2
  const t = time - n
  const coordinate = (i) => {
    if (t <= 0) return a[i] + t * a[size + i]
    if (t >= 1) return b[i] + (t - 1) * b[size + i]
    const delta = b[i] - a[i], left = a[size + i], right = b[size + i]
    return a[i] + t * (left + t * (3 * delta - 2 * left - right + t * (left + right - 2 * delta)))
  }
  const x = coordinate(0) / 1e5, y = coordinate(1) / 1e5
  if (size === 2) return [1, 0, x, 0, 1, y]
  return [1 + coordinate(2) / 1919e5, coordinate(4) / 1079e5, x,
    coordinate(3) / 1919e5, 1 + coordinate(5) / 1079e5, y]
}

// From an output pixel to a pixel in the other pose. The top left centre is (0, 0).
const between = ([a, b, x, c, d, y], [e, f, u, g, h, v]) => {
  const det = e * h - f * g, dx = x - u, dy = y - v
  return [(h * a - f * c) / det, (h * b - f * d) / det, (h * dx - f * dy) / det,
    (e * c - g * a) / det, (e * d - g * b) / det, (e * dy - g * dx) / det]
}

/** Times are in source frames relative to the first drawing. Read the nearest
 * drawing or a neighbour for edges. Blur reads the finished centre picture. */
export const motionFor = (id) => {
  const [count, first, holds, path] = tracks[id]
  // Include the left endpoint even when the new rate rounds it a few ulps down.
  const held = t => holds.includes(Math.floor((t - first) * 2.5 + 0.5 + 1e-10))
  const pose = t => poseAt(path, Math.max(-1, Math.min(path.length, t)))
  const map = (t, n) => between(pose(t), pose(n))
  const blur = (t, sampleTime) => between(pose(sampleTime), pose(t))
  return { count, first, map, blur, held }
}
