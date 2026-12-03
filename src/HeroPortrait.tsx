import { useEffect, useId, useRef } from 'react'
import phuc from './assets/teacher-phuc-navy-cutout.png'

const radians = Math.PI / 180
const turn = Math.PI * 2
const radius = 345
const focalLength = 1350
const names = 'ESSENCE • SYSTEM • CONNECT • ARTICULATE • PUSH • EXPAND • DEEP PROCESSING METHOD •'

function makeOrbit(text: string, tiltX: number, tiltY: number, centerY: number, speed: number, start: number) {
  let distance = 0
  const words = text.split(' ').map(word => {
    const width = word.length + 1
    const center = distance + width / 2
    distance += width
    return { word, center }
  })

  return {
    sinX: Math.sin(tiltX * radians), cosX: Math.cos(tiltX * radians),
    sinY: Math.sin(tiltY * radians), cosY: Math.cos(tiltY * radians),
    centerY, speed, start,
    words: words.map(({ word, center }) => ({ word, angle: center / distance * turn })),
  }
}

const orbits = [
  makeOrbit(names, 68, -14, 251, .205, .17),
]

type Orbit = typeof orbits[number]
type Layer = 'back' | 'front'
type Point = { x: number; y: number; z: number; scale: number }

function project(orbit: Orbit, angle: number): Point {
  const x = radius * Math.cos(angle)
  const y = radius * Math.sin(angle)
  // CSS rotateX(...) rotateY(...) applies the Y rotation first.
  const depth = -x * orbit.sinY
  const z = y * orbit.sinX + depth * orbit.cosX
  const scale = focalLength / (focalLength - z)

  return {
    x: 320 + x * orbit.cosY * scale,
    y: orbit.centerY + (y * orbit.cosX - depth * orbit.sinX) * scale,
    z, scale,
  }
}

const arcSamples = 360

function arcDistances(orbit: Orbit) {
  const distances = [0]
  let previous = project(orbit, 0)
  for (let i = 1; i <= arcSamples; i++) {
    const next = project(orbit, i / arcSamples * turn)
    distances.push(distances[i - 1] + Math.hypot(next.x - previous.x, next.y - previous.y))
    previous = next
  }
  return distances
}

const orbitDistances = orbits.map(arcDistances)

function glyphAngle(distances: number[], center: number, offset: number) {
  const sample = ((center / turn % 1 + 1) % 1) * arcSamples
  const index = Math.floor(sample)
  const distance = distances[index] + (sample - index) * (distances[index + 1] - distances[index])
  const length = distances[arcSamples]
  const target = ((distance - offset) % length + length) % length
  let low = 0
  let high = arcSamples
  while (high - low > 1) {
    const middle = (low + high) >> 1
    if (distances[middle] <= target) low = middle
    else high = middle
  }
  return (low + (target - distances[low]) / (distances[high] - distances[low])) / arcSamples * turn
}

function makeGlyphs(word: string) {
  let width = 0
  const glyphs = Array.from(word, character => {
    const advance = 'I•'.includes(character) ? 7 : 'MW'.includes(character) ? 16 : 12
    const offset = width + advance / 2
    width += advance
    return { character, offset }
  })
  return glyphs.map(glyph => ({ ...glyph, offset: glyph.offset - width / 2 }))
}

function glyphPose(orbit: Orbit, angle: number) {
  const point = project(orbit, angle)
  const next = project(orbit, angle - .006)
  const dx = next.x - point.x
  const dy = next.y - point.y
  const rotation = Math.atan2(dx < 0 ? -dy : dy, Math.abs(dx)) / radians
  const depth = Math.min(Math.max(point.z / 70, 0), 1)
  const opacity = .2 + .8 * depth * depth * (3 - 2 * depth)
  return { front: point.z > 0, opacity, transform: 'translate(' + point.x.toFixed(2) + ' ' + point.y.toFixed(2) + ') rotate(' + rotation.toFixed(2) + ') scale(' + point.scale.toFixed(3) + ')' }
}

function trackPaths(orbit: Orbit) {
  const paths = { front: '', back: '' }
  let previous = project(orbit, 0)
  const move = (point: Point) => point.x.toFixed(2) + ' ' + point.y.toFixed(2)
  const layer = (point: Point) => point.z > 0 ? 'front' : 'back'
  paths[layer(previous)] = 'M' + move(previous)
  let full = 'M' + move(previous)

  for (let step = 1; step <= 144; step++) {
    const next = project(orbit, step / 144 * turn)
    if (layer(previous) !== layer(next)) {
      const ratio = previous.z / (previous.z - next.z)
      const edge = { ...next, x: previous.x + (next.x - previous.x) * ratio, y: previous.y + (next.y - previous.y) * ratio }
      paths[layer(previous)] += 'L' + move(edge)
      paths[layer(next)] += 'M' + move(edge)
    }
    paths[layer(next)] += 'L' + move(next)
    full += 'L' + move(next)
    previous = next
  }

  return { front: paths.front, back: full + 'Z' }
}

const tracks = orbits.map(trackPaths)
const orbitGlyphs = orbits.map(orbit => orbit.words.flatMap(({ word, angle }) =>
  makeGlyphs(word).map(glyph => ({ ...glyph, angle }))
))

function OrbitLayer({ layer }: { layer: Layer }) {
  const id = useId()
  return (
    <svg className={'hero-gyroscope hero-gyroscope-' + layer} aria-hidden="true" viewBox="0 0 640 475" focusable="false">
      {layer === 'front' && (
        <defs>
          <linearGradient id={id + '-fade'} gradientUnits="userSpaceOnUse" x1="-26" x2="666">
            <stop stopColor="black" /><stop offset=".14" stopColor="white" />
            <stop offset=".86" stopColor="white" /><stop offset="1" stopColor="black" />
          </linearGradient>
          <mask id={id + '-join'} maskUnits="userSpaceOnUse" x="-55" y="0" width="750" height="475">
            <rect x="-55" width="750" height="475" fill={'url(#' + id + '-fade)'} />
          </mask>
        </defs>
      )}
      {orbits.map((orbit, index) => (
        <g key={index} className="gyro-orbit">
          <g mask={layer === 'front' ? 'url(#' + id + '-join)' : undefined}>
            <path className="gyro-track-edge" d={tracks[index][layer]} />
            <path className="gyro-track" d={tracks[index][layer]} />
          </g>
          <g className="gyro-words">
            {orbitGlyphs[index].map(({ character, offset, angle }, wordIndex) => {
              const pose = glyphPose(orbit, glyphAngle(orbitDistances[index], angle + orbit.start, offset))
              return (
                <text key={wordIndex} data-orbit-word={index + '-' + wordIndex} textAnchor="middle"
                  dominantBaseline="central" transform={pose.transform} opacity={pose.opacity}
                  visibility={pose.front === (layer === 'front') ? 'visible' : 'hidden'}>{character}</text>
              )
            })}
          </g>
        </g>
      ))}
    </svg>
  )
}

export default function HeroPortrait({ mobile = false }: { mobile?: boolean }) {
  const portrait = useRef<HTMLElement>(null)

  useEffect(() => {
    const container = portrait.current
    if (!container) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const phone = window.matchMedia('(max-width: 600px)')
    const layers = ['front', 'back'] as const
    const nodes = layers.map(layer => Array.from(container.querySelectorAll<SVGTextElement>('.hero-gyroscope-' + layer + ' [data-orbit-word]')))
    const phases = orbits.map(orbit => orbit.start)
    let hovered = false
    let pace = 1
    let lastTime: number | undefined
    let frame = 0

    function draw(time: number) {
      const delta = lastTime === undefined ? 0 : Math.min((time - lastTime) / 1000, .05)
      lastTime = time
      pace += ((hovered ? .24 : 1) - pace) * (1 - Math.exp(-4 * delta))
      let wordIndex = 0

      orbits.forEach((orbit, index) => {
        phases[index] = (phases[index] + orbit.speed * pace * delta) % turn
        for (const { angle, offset } of orbitGlyphs[index]) {
          const pose = glyphPose(orbit, glyphAngle(orbitDistances[index], angle + phases[index], offset))
          nodes.forEach((layer, position) => {
            const word = layer[wordIndex]
            const visible = pose.front === (position === 0)
            const visibility = visible ? 'visible' : 'hidden'
            if (word.getAttribute('visibility') !== visibility) word.setAttribute('visibility', visibility)
            if (visible) {
              word.setAttribute('transform', pose.transform)
              word.setAttribute('opacity', pose.opacity.toFixed(3))
            }
          })
          wordIndex++
        }
      })
      frame = requestAnimationFrame(draw)
    }

    function syncMotion() {
      cancelAnimationFrame(frame)
      lastTime = undefined
      if (!motion.matches && phone.matches === mobile) frame = requestAnimationFrame(draw)
    }

    const enter = (event: PointerEvent) => { if (event.pointerType === 'mouse') hovered = true }
    const leave = () => { hovered = false }
    container.addEventListener('pointerenter', enter)
    container.addEventListener('pointerleave', leave)
    motion.addEventListener('change', syncMotion)
    phone.addEventListener('change', syncMotion)
    syncMotion()
    return () => {
      cancelAnimationFrame(frame)
      container.removeEventListener('pointerenter', enter)
      container.removeEventListener('pointerleave', leave)
      motion.removeEventListener('change', syncMotion)
      phone.removeEventListener('change', syncMotion)
    }
  }, [mobile])

  return (
    <figure className={'hero-portrait hero-portrait-solo ' + (mobile ? 'hero-portrait-mobile' : 'hero-portrait-desktop')} ref={portrait}>
      <OrbitLayer layer="back" />
      <img src={phuc} alt="Thầy Phúc trong áo vest xanh navy" width={1087} height={1447} fetchPriority="high" />
      <OrbitLayer layer="front" />
      <figcaption className="hero-portrait-labels">
        <span>Thầy Phúc</span>
      </figcaption>
    </figure>
  )
}
