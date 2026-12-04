import { useEffect, useRef, useState } from 'react'
import './qui-story.css'

const frames = ['Mắc bệnh', 'Tìm thuốc', 'Khỏi bệnh', 'Truyền động lực']

const timelineCurve = 'M 0 0 C -8 20, -12 51, 0 67 C 16 88, 70 78, 100 100'

function TimelinePath() {
  return (
    <svg className="quy-timeline-curve" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path d={timelineCurve} />
      <path className="quy-timeline-curve-fill" d={timelineCurve} pathLength="1" />
      <path className="quy-timeline-curve-dashes" d={timelineCurve} />
    </svg>
  )
}

export interface StudentJourney {
  name: string
  shortName?: string
  school?: string
  photo?: string
  score?: string
  title: string
  titleAccent?: string
  intro?: string
  imagePrefix?: string
  steps: [string, string, string, string]
  method: { href: string; name: string }
}

function JourneyImage({ journey, step }: { journey: StudentJourney; step: number }) {
  const method = journey.method.name
  const image = journey.imagePrefix ?? method.toLowerCase()

  return <figure className="quy-illustration">
    <img src={`/student-stories/${image}-frame-${step + 1}.webp`} alt="" width={640} height={480} loading="lazy" />
    {step === 2 && journey.score && <span className="quy-image-score" aria-hidden="true">{journey.score} IELTS</span>}
    {step === 3 && <span className="quy-image-essence" aria-hidden="true">{method}</span>}
  </figure>
}

function StoryTimeline({ journey }: { journey: StudentJourney }) {
  const timeline = useRef<HTMLOListElement>(null)

  useEffect(() => {
    if (!timeline.current || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.setAttribute('data-reached', '')
        observer.unobserve(entry.target)
      }
    }, { threshold: .25 })
    timeline.current.querySelectorAll('li').forEach(item => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return <ol className="quy-timeline" ref={timeline} aria-label={`Bốn mốc trong câu chuyện của ${journey.name}`}>
    {frames.map((label, index) => <li key={label}>
      {index < frames.length - 1 && (
        <TimelinePath />
      )}
      <span className="quy-timeline-node" aria-hidden="true">{index + 1}</span>
      <div className="quy-timeline-content">
        <JourneyImage journey={journey} step={index} />
        <div>
          <h4>{label}</h4>
          <p>{journey.steps[index]}</p>
        </div>
        {index === 1 && <a className="quy-timeline-link" href={journey.method.href}>{'Thử ' + journey.method.name} →</a>}
      </div>
    </li>)}
  </ol>
}

export default function QuyStory({ journey }: { journey: StudentJourney }) {
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const frame = frames[step]

  function goTo(next: number) {
    if (next < 0 || next >= frames.length || next === step) return
    setDirection(next > step ? 1 : -1)
    setStep(next)
  }

  return (
    <article className="quy-story" aria-label={`Hành trình của ${journey.name}`}>
      <header className="quy-profile">
        {journey.photo && <img src={journey.photo} alt="" width={52} height={52} loading="lazy" />}
        <div><strong>{journey.name}</strong><small>{journey.school}</small></div>
      </header>
      <h3 className="quy-title">{journey.titleAccent && <><span className="quy-title-score">{journey.titleAccent}</span>{' '}</>}{journey.title}</h3>
      {journey.intro && <p className="quy-intro">{journey.intro}</p>}
      <StoryTimeline journey={journey} />
      <div className="quy-stage"
        onTouchStart={({ touches }) => { touchStart.current = { x: touches[0].clientX, y: touches[0].clientY } }}
        onTouchEnd={({ changedTouches }) => {
          const start = touchStart.current
          touchStart.current = null
          if (!start) return
          const dx = changedTouches[0].clientX - start.x
          const dy = changedTouches[0].clientY - start.y
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) goTo(step + (dx < 0 ? 1 : -1))
        }}
        onTouchCancel={() => { touchStart.current = null }}>
        <div key={step} className="quy-frame" data-step={step} data-direction={direction}>
          <JourneyImage journey={journey} step={step} />
          <div className="quy-frame-copy" aria-live="polite">
            <small>{step + 1} / {frames.length} · {frame}</small>
            <h3>{frame}</h3>
            <p>{journey.steps[step]}</p>
          </div>
          {step === 1 && <a className="quy-timeline-link" href={journey.method.href}>Thử {journey.method.name} →</a>}
        </div>
      </div>
      <nav className="quy-controls" aria-label="Điều hướng các mốc câu chuyện">
        <button type="button" onClick={() => goTo(step - 1)} disabled={step === 0}>Trước</button>
        <div className="quy-dots">{frames.map((label, index) => <button key={label} type="button" aria-label={label} aria-current={step === index ? 'step' : undefined} onClick={() => goTo(index)} />)}</div>
        <button type="button" onClick={() => goTo(step + 1)} disabled={step === frames.length - 1}>Tiếp</button>
      </nav>
    </article>
  )
}
