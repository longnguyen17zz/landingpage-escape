import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type MouseEvent } from 'react'
import { AnimatePresence, LazyMotion, MotionConfig, useIsPresent, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { methods } from './methods'
import Demo from './Demo'
import PointingHand from './PointingHand'
import './chapter-slider.css'

const chapters = [
  { id: 'essence', color: '#fff0cc' },
  { id: 'system', color: '#e2f1ff' },
  { id: 'connect-vocabulary', color: '#e0f3e8' },
  { id: 'articulate', color: '#ffece4' },
  { id: 'push', color: '#ece9ff' },
  { id: 'expand', color: '#e5f3ee' },
] as const

const copy = Object.fromEntries(methods.map(method => [method.id, method]))
const chapterAnchors = methods.flatMap(({ id }) => [id, id + '-example']).concat('try-system')
const portraits = import.meta.glob<string>('./assets/methods/*.webp', {
  eager: true, query: '?url', import: 'default',
})
const chapterPrompts: Record<string, { question: string; invitation: string }> = {
  essence: { question: 'Tiếng Anh có đơn giản chỉ là công thức?', invitation: 'Cùng xem ESCAPE đã làm gì để thay đổi tư duy của bạn.' },
  system: { question: 'Nghe được từng từ mà vẫn lỡ ý?', invitation: 'Vì chưa hiểu âm tiết rơi vào đâu, làm ngữ cảnh hiểu bị lỡ nhịp, ESCAPE đã làm gì.' },
  'connect-vocabulary': { question: 'Vừa học từ mới, quay đi đã quên?', invitation: 'Hãy học từ theo cách kể chuyện, các mảnh ghép từ sẽ ghép vào trí não.' },
  'connect-listening': { question: 'Bài nghe vừa bắt đầu, bạn đã mất mạch?', invitation: 'Nhìn chủ đề trước và thử đoán cụm còn thiếu. Khi nghe thật, dùng dự đoán để kiểm tra.' },
  articulate: { question: 'Quên một từ giữa câu, nói tiếp thế nào?', invitation: 'Cùng xem ESCAPE đưa ra cho bạn hướng giải quyết như thế nào!' },
  push: { question: 'Làm lại bài nghe vẫn sai chỗ cũ?', invitation: 'Thử xem khi nào nên nghe lại, khi nào nên xin gợi ý đúng đoạn bạn đang vướng.' },
  expand: { question: 'Nói được một câu rồi hết ý?', invitation: 'Bài viết của bạn ngắn tũn không phải do bạn bí ý mà do bạn chưa biết cách triển khai mở rộng.' },
}
const loadMotion = () => import('./chapter-motion').then(module => module.default)
const motionTiming = { duration: .5, ease: [0.22, 1, 0.36, 1] as const }
const panelVariants = {
  enter: (direction: number) => ({ x: direction * 62, scale: .985, opacity: .25 }),
  visible: { x: 0, scale: 1, opacity: 1 },
  exit: (direction: number) => ({ x: -direction * 55, scale: .985, opacity: 0 }),
}

function ChapterNavigation({ active, select }: { active: number; select: (index: number) => void }) {
  return <div className="chapter-nav" role="tablist" aria-label="Sáu chương ESCAPE">
    {chapters.map(({ id }, index) => <button key={id} id={'chapter-tab-' + index} role="tab" type="button"
      aria-selected={index === active} aria-controls="chapter-panel" tabIndex={index === active ? 0 : -1}
      onClick={() => select(index)}>
      {index === active && <m.span aria-hidden="true" className="chapter-indicator" layoutId="escape-chapter-active" transition={motionTiming} />}
      <span aria-hidden="true">{copy[id].letter}</span><strong>{copy[id].name}</strong>
    </button>)}
  </div>
}

function ChapterProgress({ active }: { active: number }) {
  return <div className="chapter-progress" role="progressbar" aria-label="Vị trí trong sáu chương ESCAPE"
    aria-valuemin={1} aria-valuemax={chapters.length} aria-valuenow={active + 1}>
    <span style={{ width: ((active + 1) / chapters.length) * 100 + '%' }} />
  </div>
}

function ChapterViewport({ active, direction, listening, setListening, practiceOpen, togglePractice, onConsult }: {
  active: number; direction: number
  listening: boolean; setListening: (value: boolean) => void
  practiceOpen: boolean; togglePractice: () => void
  onConsult: (event: MouseEvent<HTMLAnchorElement>, method: string) => void
}) {
  const present = useIsPresent()
  const reduce = useReducedMotion()
  const { id } = chapters[active]
  const connect = id === 'connect-vocabulary'
  const method = copy[connect && listening ? 'connect-listening' : id]
  const prompt = chapterPrompts[method.id]
  const invitationEnd = prompt.invitation.lastIndexOf(' ') + 1
  const portrait = portraits['./assets/methods/' + method.id + '.webp']
  const actions = <>
    <a className="button" href={'?source=' + method.id + '#consultation'} onClick={event => onConsult(event, method.id)}>Đăng ký tư vấn</a>
    <button className="chapter-practice-toggle" type="button" aria-expanded={practiceOpen} aria-controls="chapter-practice" onClick={togglePractice}>Quy trình luyện tập</button>
  </>
  return <m.article className="chapter-slide" data-active={present} inert={!present} tabIndex={0}
    variants={panelVariants} custom={reduce ? 0 : direction}
    initial={reduce ? false : 'enter'} animate="visible" exit="exit" transition={reduce ? { duration: 0 } : motionTiming}>
    <div className="chapter-copy">
      <div className="chapter-kicker"><span aria-hidden="true">{method.letter}</span><div>
        <h3>{prompt.question}</h3>
        {method.id !== 'push' && <p>{method.name} · {method.subtitle}</p>}
      </div></div>
      <p className="chapter-solution">
        {prompt.invitation.slice(0, invitationEnd)}<span className="chapter-invitation-end">{prompt.invitation.slice(invitationEnd)}
        <PointingHand />
        </span>
      </p>
    </div>
    {portrait && <img className="chapter-portrait" src={portrait} alt="" width={600} height={600} loading="lazy" decoding="async" />}
    <div className="chapter-lab">
      {connect && <div className="chapter-choices chapter-subnav" role="group" aria-label="Chọn nhánh Connect">
        <button aria-pressed={!listening} onClick={() => setListening(false)}>Từ kết nối</button>
        <button aria-pressed={listening} onClick={() => setListening(true)}>Nghe kết nối</button>
      </div>}
      <Demo key={method.id} id={method.id} compact />
      <div className="chapter-links">{actions}</div>
    </div>
  </m.article>
}

function ChapterControls({ active, select }: { active: number; select: (index: number) => void }) {
  const previous = chapters[active - 1]
  const next = chapters[active + 1]
  return <div className="chapter-controls">
    {previous && <button className="chapter-previous" type="button" onClick={() => select(active - 1)}><span aria-hidden="true">‹</span> {copy[previous.id].name}</button>}
    <span aria-live="polite">{active + 1} / {chapters.length}</span>
    {next && <button className="chapter-next" type="button" onClick={() => select(active + 1)}>{copy[next.id].name} <span aria-hidden="true">›</span></button>}
  </div>
}

export default function EscapeChapterSlider({ onConsult }: {
  onConsult: (event: MouseEvent<HTMLAnchorElement>, method: string) => void
}) {
  const [{ active, direction }, setChapter] = useState({ active: 0, direction: 1 })
  const [listening, setListening] = useState(false)
  const [practiceOpen, setPracticeOpen] = useState(false)
  const practice = useRef<HTMLElement>(null)
  const section = useRef<HTMLElement>(null)
  const id = chapters[active].id
  const method = copy[id === 'connect-vocabulary' && listening ? 'connect-listening' : id]
  const touch = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    function syncHash() {
      const anchor = location.hash.slice(1)
      if (!chapterAnchors.includes(anchor)) return
      const methodId = anchor === 'try-system' ? 'system' : anchor.replace(/-example$/, '')
      const isListening = methodId === 'connect-listening'
      const index = chapters.findIndex(chapter => chapter.id === (isListening ? 'connect-vocabulary' : methodId))
      setPracticeOpen(false)
      setListening(isListening)
      setChapter(previous => previous.active === index ? previous : {
        active: index, direction: Math.sign(index - previous.active),
      })
      section.current?.querySelector<HTMLElement>('#chapter-tab-' + index)?.focus({ preventScroll: true })
    }
    function repeatLink(event: globalThis.MouseEvent) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      if (event.target instanceof Element && event.target.closest('a')?.getAttribute('href') === location.hash) syncHash()
    }
    syncHash()
    window.addEventListener('hashchange', syncHash)
    document.addEventListener('click', repeatLink)
    return () => {
      window.removeEventListener('hashchange', syncHash)
      document.removeEventListener('click', repeatLink)
    }
  }, [])

  useEffect(() => {
    if (practiceOpen) practice.current?.scrollIntoView({ block: 'nearest' })
  }, [practiceOpen])

  function select(index: number) {
    if (index < 0 || index >= chapters.length || index === active) return
    setPracticeOpen(false)
    setListening(false)
    setChapter({ active: index, direction: Math.sign(index - active) })
  }

  function navigate(event: KeyboardEvent<HTMLElement>) {
    if (!(event.target instanceof HTMLElement)) return
    const tab = event.target.getAttribute('role') === 'tab'
    if (!tab && !event.target.matches('.chapter-slide')) return
    const index = event.key === 'ArrowLeft' ? Math.max(active - 1, 0) :
      event.key === 'ArrowRight' ? Math.min(active + 1, chapters.length - 1) :
      event.key === 'Home' ? 0 : event.key === 'End' ? chapters.length - 1 : null
    if (index === null) return
    event.preventDefault()
    select(index)
    if (tab) event.currentTarget.querySelector<HTMLElement>('#chapter-tab-' + index)?.focus()
  }

  function endSwipe(event: PointerEvent<HTMLDivElement>) {
    const start = touch.current
    touch.current = null
    if (!start) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) select(active + (dx < 0 ? 1 : -1))
  }

  return <MotionConfig reducedMotion="user"><LazyMotion features={loadMotion} strict>
    <section id="escape-chapters" ref={section} className="wrap chapter-slider" aria-labelledby="chapter-title" onKeyDown={navigate}>
      <h2 id="chapter-title">
        {chapterAnchors.map(anchor => <span className="chapter-anchor" key={anchor} id={anchor} />)}
        Đừng nghe chúng tôi nói. Hãy{' '}
        <span className="chapter-title-emphasis">kiểm chứng sáu nguyên tắc ESCAPE</span>.
      </h2>
      <p className="chapter-instruction">Chọn một nguyên tắc để xem cách áp dụng.</p>
      <ChapterNavigation active={active} select={select} />
      <ChapterProgress active={active} />
      <div id="chapter-panel" className="chapter-viewport" role="tabpanel" aria-labelledby={'chapter-tab-' + active}
        style={{ backgroundColor: `var(--chapter-surface, ${chapters[active].color})` }}
        onPointerDown={event => {
          if (event.pointerType !== 'touch' || !(event.target instanceof Element) || event.target.closest('button,a,input,select')) return
          touch.current = { x: event.clientX, y: event.clientY }
          event.currentTarget.setPointerCapture(event.pointerId)
        }} onPointerUp={endSwipe} onPointerCancel={() => { touch.current = null }}>
        <AnimatePresence initial={false} custom={direction}>
          <ChapterViewport key={active} active={active} direction={direction} listening={listening} setListening={setListening}
            practiceOpen={practiceOpen} togglePractice={() => setPracticeOpen(open => !open)} onConsult={onConsult} />
        </AnimatePresence>
      </div>
      <section id="chapter-practice" ref={practice} hidden={!practiceOpen} aria-labelledby="chapter-practice-title">
        {practiceOpen && <>
          <div className="chapter-practice-heading">
            <h3 id="chapter-practice-title" className="brush-label">Quy trình luyện tập {method.name}</h3>
            <button type="button" onClick={() => {
              setPracticeOpen(false)
              section.current?.querySelector<HTMLElement>('[data-active="true"] .chapter-practice-toggle')?.focus()
            }}>Thu gọn</button>
          </div>
          <ol className="practice">
            {method.practice.map(step => typeof step === 'string'
              ? <li key={step}>{step}</li>
              : <li key={step.label}><div><strong>{step.label}</strong><span className="practice-detail">{step.detail}</span></div></li>)}
          </ol>
          <h4>Giá trị khi luyện tập</h4>
          <p>{method.value}</p>
          {method.note && <p className="method-note">{method.note}</p>}
        </>}
      </section>
      <ChapterControls active={active} select={select} />
    </section>
  </LazyMotion></MotionConfig>
}
