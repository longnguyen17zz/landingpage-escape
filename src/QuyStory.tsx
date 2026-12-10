import { useEffect, useRef } from 'react'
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
  video?: { src: string; poster: string; caption: string }
  steps: [string, string, string]
  method: {
    href: string
    name: string
    subtitle: string
    question: string
    note?: string
    caveat?: string
    explanation: string
    invitation: string
    experience?: { name: string; href: string }
    clip?: { youtubeId: string; caption: string }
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

function highlightQuoted(text: string) {
  return text.split(/("[^"]+"|“[^”]+”)/).map((part, index) =>
    index % 2 ? <mark className="quy-quoted" key={index}>{part}</mark> : part)
}

export default function QuyStory({ id, journey }: { id: string; journey: StudentJourney }) {
  const { experience } = journey.method
  return (
    <article id={id} className="quy-story" aria-label={`Hành trình của ${journey.name}`}>
      <div id={journey.method.href.slice(1)} className="quy-method-intro">
        <h3>
          <span className="quy-method-letter" aria-hidden="true">{journey.method.name[0]}</span>
          <span className="quy-method-name">{journey.method.name}</span>{' '}
          <span className="quy-method-subtitle">{journey.method.subtitle}</span>
        </h3>
        <p><strong>{highlightQuoted(journey.method.question)}</strong></p>
        {journey.method.note && <p>{highlightQuoted(journey.method.note)}</p>}
        {journey.method.clip && <figure className="quy-clip">
          <iframe src={`https://www.youtube-nocookie.com/embed/${journey.method.clip.youtubeId}?playsinline=1&rel=0`} title={journey.method.clip.caption} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
          <figcaption>{journey.method.clip.caption}</figcaption>
        </figure>}
        <p>{highlightQuoted(journey.method.explanation)}</p>
        {journey.method.caveat && <p className="quy-method-caveat"><em>{journey.method.caveat}</em></p>}
        {experience && <a className="quy-experience-cta" href={experience.href}>
          Thử ngay phương pháp {experience.name} một trong các vận dụng của {journey.method.name.toUpperCase()} <span aria-hidden="true">→</span>
        </a>}
      </div>
      <a className="quy-story-jump" href={`#${id}-profile`}>
        Xem {journey.name} áp dụng {journey.method.name} <span aria-hidden="true">↓</span>
      </a>
      <header id={`${id}-profile`} className="quy-profile">
        {journey.photo && <img src={journey.photo} alt="" width={52} height={52} loading="lazy" />}
        <div><strong>{journey.name}</strong>{journey.school && <small>{journey.school}</small>}</div>
      </header>
      <div className="quy-title-row">
        <h3 className="quy-title">{journey.titleAccent && <><span className="quy-title-score">{journey.titleAccent}</span>{' '}</>}{journey.title}</h3>
      </div>
      {journey.intro && <p className="quy-intro">{journey.intro}</p>}
      <StoryTimeline journey={journey} />
      {journey.video && <figure className="quy-video">
        <figcaption>{journey.video.caption}</figcaption>
        <video src={journey.video.src} poster={journey.video.poster} width={1280} height={720} controls playsInline preload="none" aria-label={journey.video.caption} />
      </figure>}
      <div className="student-story-actions">
        <a className="button campaign-primary" href="#consultation">Nhận thông tin tài liệu, phương pháp học và tư vấn</a>
      </div>
    </article>
  )
}
