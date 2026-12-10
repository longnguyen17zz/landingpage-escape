import { useEffect, useRef } from 'react'
import PointingHand from './PointingHand'
import './qui-story.css'

const frames = ['Mắc bệnh', 'Tìm thuốc', 'Khỏi bệnh']

const timelineCurve = 'M 0 0 C -8 20, -12 51, 0 67 C 16 88, 70 78, 100 100'

function TimelinePath({ horizontal = false }: { horizontal?: boolean }) {
  const curve = horizontal ? 'M 0 50 C 38 -35, 62 135, 100 50' : timelineCurve
  return (
    <svg className={horizontal ? 'quy-timeline-curve quy-timeline-curve-horizontal' : 'quy-timeline-curve quy-timeline-curve-vertical'} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path d={curve} />
      <path className="quy-timeline-curve-fill" d={curve} pathLength="1" />
      <path className="quy-timeline-curve-dashes" d={curve} />
    </svg>
  )
}

export interface StudentJourney {
  name: string
  school?: string
  photo?: string
  score?: string
  title: string
  titleAccent?: string
  intro?: string
  imagePrefix?: string
  solutionImage?: string
  solutionImageLabel?: string
  steps: [string, string, string]
  method: {
    href: string
    name: string
    subtitle: string
    question: string
    explanation: string
    invitation: string
    experience?: { name: string; href: string }
  }
}

function JourneyImage({ journey, step }: { journey: StudentJourney; step: number }) {
  const method = journey.method.name
  const image = journey.imagePrefix ?? method.toLowerCase()
  const score = step === 2 ? journey.score : undefined
  const frame = score ? '3-wide-paper' : step + 1
  const filename = (step === 1 ? journey.solutionImage : undefined) ?? `${image}-frame-${frame}.webp`

  return <figure className="quy-illustration">
    <img src={`/student-stories/${filename}`} alt="" width={640} height={480} loading="lazy" />
    {score && <span className="quy-image-score" aria-hidden="true">{score} IELTS</span>}
    {step === 1 && journey.solutionImageLabel && <span className="quy-image-label" aria-hidden="true">{journey.solutionImageLabel}</span>}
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

  return <ol className="quy-timeline quy-timeline-compact" ref={timeline} aria-label={`Các chặng trong câu chuyện của ${journey.name}`}>
    {frames.map((label, index) => <li key={label}>
      {index < frames.length - 1 && (
        <><TimelinePath /><TimelinePath horizontal /></>
      )}
      <span className="quy-timeline-node" aria-hidden="true">{index + 1}</span>
      <div className="quy-timeline-content">
        <JourneyImage journey={journey} step={index} />
        <div>
          <h4>{label}</h4>
          <p>{journey.steps[index]}</p>
        </div>
      </div>
    </li>)}
  </ol>
}

export default function QuyStory({ id, journey }: { id: string; journey: StudentJourney }) {
  const { experience } = journey.method
  return (
    <article id={id} className="quy-story" aria-label={`Hành trình của ${journey.name}`}>
      <div className="quy-method-intro">
        <h3>
          <span className="quy-method-letter" aria-hidden="true">{journey.method.name[0]}</span>
          <span className="quy-method-name">{journey.method.name}</span>{' '}
          <span className="quy-method-subtitle">{journey.method.subtitle}</span>
        </h3>
        <p className={journey.method.name === 'Connect' ? 'quy-connect-question' : undefined}><strong>{journey.method.question}</strong></p>
        <p>{journey.method.explanation}</p>
      </div>
      <a className="quy-story-jump" href={`#${id}-profile`}>
        Xem {journey.name} áp dụng {journey.method.name} <span aria-hidden="true">↓</span>
      </a>
      <header id={`${id}-profile`} className="quy-profile">
        {journey.photo && <img src={journey.photo} alt="" width={52} height={52} loading="lazy" />}
        <div><strong>{journey.name}</strong><small>{journey.school}</small></div>
      </header>
      <div className="quy-title-row">
        <h3 className="quy-title">{journey.titleAccent && <><span className="quy-title-score">{journey.titleAccent}</span>{' '}</>}{journey.title}</h3>
        {experience && <a className="quy-experience-cta" href={experience.href}>
          Thử ngay phương pháp {experience.name} <span aria-hidden="true">→</span>
        </a>}
      </div>
      {journey.intro && <p className="quy-intro">{journey.intro}</p>}
      <StoryTimeline journey={journey} />
      <a className="quy-compact-method quy-timeline-link" href={journey.method.href}>
        <span>{journey.method.invitation}</span>
        <PointingHand />
      </a>
      <div className="student-story-actions">
        <a className="button campaign-primary" href="#consultation">Nhận phương pháp học</a>
      </div>
    </article>
  )
}
