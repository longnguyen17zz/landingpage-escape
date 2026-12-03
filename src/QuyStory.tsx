import { useEffect, useRef, useState } from 'react'
import './qui-story.css'

const frames = [
  { label: 'Mắc bệnh', title: 'Ôn bao nhiêu công thức, đến lúc viết vẫn bí?', copy: 'Quý từng loay hoay trước biểu đồ Writing. Có công thức trong vở, nhưng nhìn đề vẫn mất nhiều thời gian để chọn ý và bắt đầu viết.' },
  { label: 'Tìm thuốc', title: 'Essence giúp Quý nhìn ngữ pháp theo cách khác', copy: 'Nguyên tắc đầu tiên của ESCAPE giúp bạn hiểu mỗi cấu trúc làm được gì. Thử gộp hai câu dưới đây để thấy ý chính và phần mô tả được sắp xếp ra sao.' },
  { label: 'Khỏi bệnh', title: 'IELTS 8.0, Nghe và Đọc đều 9.0', copy: 'Ở tuổi 13, Quý đạt 8.0 IELTS. Với Writing, Quý cũng đã biết cách đọc biểu đồ và chọn ý cần triển khai.' },
  { label: 'Truyền động lực', title: 'Bạn cũng đang nhắm đến một band điểm mới?', copy: 'Thử một bài Essence để xem bạn có thể dùng cấu trúc linh hoạt hơn ra sao. PPS có thể giúp bạn chọn cách luyện phù hợp với mục tiêu của mình.' },
]

const illustrations = [
  'Quý vò đầu trước những trang ghi công thức',
  'Quý cầm viên thuốc phát sáng tượng trưng cho Essence',
  'Quý vui mừng cầm tờ kết quả minh họa',
  'Quý mỉm cười và chỉ tay về phía phần trải nghiệm',
]

const mobileCopy = [
  'Quý từng học nhiều công thức nhưng vẫn bí khi phải chọn cấu trúc để diễn đạt điều mình muốn viết.',
  'Quý biết đến ESCAPE khi thầy Phúc ghé trường Nguyễn Du. Essence bắt đầu từ câu hỏi: cấu trúc này giúp mình làm rõ ý gì?',
  'Quý biết cách tiếp cận biểu đồ và chọn ý cần viết. Năm 13 tuổi, Quý đạt 8.0 Overall, 9.0 Listening và 9.0 Reading.',
  'Thử gộp hai câu về Hội An để thấy phần mô tả có thể đổi vị trí mà ý chính vẫn rõ.',
]

function FrameImage({ step, lazy = false }: { step: number; lazy?: boolean }) {
  return <figure className="quy-illustration">
    <img src={`/student-stories/quy-frame-${step + 1}.webp`} alt={illustrations[step]} width={640} height={480} loading={lazy ? 'lazy' : undefined} />
    {step === 2 && <span className="quy-image-score" aria-hidden="true">8.0 IELTS</span>}
    {step === 3 && <span className="quy-image-essence" aria-hidden="true">Essence</span>}
    {/* <figcaption>Minh họa AI</figcaption> */}
  </figure>
}

function StoryActions({ onNext }: { onNext: () => void }) {
  return <div className="quy-actions">
    <a className="button secondary" href="#consultation">Đăng ký tư vấn</a>
    <button type="button" className="quy-next-story" onClick={onNext}>Câu chuyện khác <span aria-hidden="true">→</span></button>
  </div>
}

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
  school?: string
  photo?: string
  score?: string
  title: string
  steps: [string, string, string, string]
  method: { href: string; name: string }
}

function JourneyImage({ journey, step }: { journey: StudentJourney; step: number }) {
  const method = journey.method.name
  const image = method.toLowerCase()

  return <figure className="quy-illustration">
    <img src={`/student-stories/${image}-frame-${step + 1}.webp`} alt="" width={640} height={480} loading="lazy" />
    {step === 2 && journey.score && <span className="quy-image-score" aria-hidden="true">{journey.score} IELTS</span>}
    {step === 3 && <span className="quy-image-essence" aria-hidden="true">{method}</span>}
    {/* <figcaption>Minh họa AI</figcaption> */}
  </figure>
}

function StoryTimeline({ journey, onNext }: { journey?: StudentJourney; onNext: () => void }) {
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

  return <ol className="quy-timeline" ref={timeline} aria-label={`Bốn mốc trong câu chuyện của ${journey?.name ?? 'Quý'}`}>
    {frames.map(({ label }, index) => <li key={label}>
      {index < frames.length - 1 && (
        <TimelinePath />
      )}
      <span className="quy-timeline-node" aria-hidden="true">{index + 1}</span>
      <div className="quy-timeline-content">
        {journey ? <JourneyImage journey={journey} step={index} /> : <FrameImage step={index} lazy />}
        <div>
          <h4>{label}</h4>
          <p>{(journey?.steps ?? mobileCopy)[index]}</p>
        </div>
        {index === 1 && <a className="quy-timeline-link" href={journey?.method.href ?? '#essence'}>{journey ? 'Thử ' + journey.method.name : 'Thử gộp hai câu với Essence'} →</a>}
        {index === frames.length - 1 && <StoryActions onNext={onNext} />}
      </div>
    </li>)}
  </ol>
}

export default function QuyStory({ journey, onNext }: { journey?: StudentJourney; onNext: () => void }) {
  const [step, setStep] = useState(0)
  const [combined, setCombined] = useState(false)
  const [direction, setDirection] = useState(1)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const frame = frames[step]

  function goTo(next: number) {
    if (next < 0 || next >= frames.length || next === step) return
    setDirection(next > step ? 1 : -1)
    setStep(next)
  }

  return (
    <article className="quy-story" aria-label={`Hành trình của ${journey?.name ?? 'Nguyễn Trọng Quý'}`}>
      <header className="quy-profile">
        {(!journey || journey.photo) && <img src={journey?.photo ?? "/student-stories/testimonial-1.webp"} alt="" width={52} height={52} loading="lazy" />}
        <div><strong>{journey?.name ?? 'Nguyễn Trọng Quý'}</strong><small>{journey ? journey.school : 'Trường THCS Nguyễn Du'}</small></div>
      </header>
      <h3 className="quy-title">{journey?.title ?? 'IELTS 8.0 ở tuổi 13'}</h3>
      {!journey && <p className="quy-intro">Từ 5.0 đến IELTS 8.0, Quý đã đổi cách học thế nào?</p>}
      <StoryTimeline journey={journey} onNext={onNext} />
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
          {journey ? <JourneyImage journey={journey} step={step} /> : <FrameImage step={step} lazy />}
          <div className="quy-frame-copy" aria-live="polite">
            <small>{step + 1} / {frames.length} · {frame.label}</small>
            <h3>{journey ? frame.label : frame.title}</h3>
            <p>{journey?.steps[step] ?? frame.copy}</p>
          </div>
          {step === 1 && !journey && <div className="quy-example">
            <strong>Essence · Ngữ pháp hiểu bản chất</strong>
            <p lang="en" aria-live="polite">{combined
              ? <>Hoi An, <mark>which is a beautiful town</mark>, attracts many tourists every year.</>
              : <>Hoi An is a beautiful town.<br />Many tourists visit it every year.</>}</p>
            <button type="button" className="button secondary" onClick={() => setCombined(!combined)}>{combined ? 'Xem lại hai câu gốc' : 'Thử gộp hai câu'}</button>
          </div>}
          {step === 2 && !journey && <dl className="quy-scores">
            <div><dt>IELTS Overall</dt><dd>8.0</dd></div>
            <div><dt>Listening</dt><dd>9.0</dd></div>
            <div><dt>Reading</dt><dd>9.0</dd></div>
          </dl>}
          {step === 3 && <StoryActions onNext={onNext} />}
        </div>
      </div>
      <nav className="quy-controls" aria-label="Điều hướng các mốc câu chuyện">
        <button type="button" onClick={() => goTo(step - 1)} disabled={step === 0}>Trước</button>
        <div className="quy-dots">{frames.map(({ label }, index) => <button key={label} type="button" aria-label={label} aria-current={step === index ? 'step' : undefined} onClick={() => goTo(index)} />)}</div>
        <button type="button" onClick={() => goTo(step + 1)} disabled={step === frames.length - 1}>Tiếp</button>
      </nav>
    </article>
  )
}
