import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { methods } from './methods'
import Demo from './Demo'
import Consultation from './Consultation'
import ContactLinks from './ContactLinks'
import ConsultationToastPreview from './ConsultationToastPreview'
import StudentStories from './StudentStories'
import StudentResults from './StudentResults'
import AcademicPerspectives from './AcademicPerspectives'
import CourseRoadmap from './CourseRoadmap'
import EscapeChapterSlider from './EscapeChapterSlider'
import { privacyUrl } from './lead'
import CreatorStory from './CreatorStory'
import './styles.css'
import './campaign.css'

const navigation = [
  ['escape-chapters', '6 nguyên tắc'],
  ['stories', 'Chia sẻ học viên'], ['faq', 'FAQ'],
]

const principles = [
  ['E', 'Essence', 'Ngữ pháp hiểu bản chất', 'essence'],
  ['S', 'System', 'Nghe kết nối', 'system'],
  ['C', 'Connect', 'Từ kết nối', 'connect-vocabulary'],
  ['A', 'Articulate', 'Nói giải thích', 'articulate'],
  ['P', 'Push', 'Nghe ép, đọc ép', 'push'],
  ['E', 'Expand', 'Phát triển ý', 'expand'],
]

const questions = [
  ['ESCAPE là gì?', 'ESCAPE gồm sáu nguyên tắc học tiếng Anh dành cho người Việt: Essence, System, Connect, Articulate, Push và Expand.'],
  ['ESCAPE dành cho ai?', 'Phương pháp này dành cho học sinh lớp 9–12, phụ huynh, sinh viên và người muốn xây lại nền tảng tiếng Anh.'],
  ['Mất gốc có tìm hiểu ESCAPE được không?', 'Có. Bạn có thể bắt đầu bằng các ví dụ minh họa và tìm hiểu cách luyện phù hợp với khó khăn hiện tại.'],
  ['Có cần điểm IELTS để bắt đầu?', 'Bạn có thể khám phá các minh họa ngay trên trang mà không cần cung cấp điểm IELTS.'],
  ['Tôi có thể trải nghiệm phương pháp ở đâu?', 'Các minh họa tương tác nằm trong từng khối nguyên tắc trên trang.'],
  ['Cần học trong bao lâu?', 'Thời gian phụ thuộc vào trình độ và khóa, mục tiêu và cách luyện tập của mỗi người.'],
  ['Ai nghiên cứu phương pháp ESCAPE?', 'Thầy Nguyễn Hữu Phúc nghiên cứu, xây dựng và giảng dạy ESCAPE. Thầy Riley tham gia giảng dạy.'],
]

function Header() {
  return <header className="header">
    <div className="wrap header-inner">
      <a href="#hero" className="brand"><span className="brand-mark" aria-hidden="true">P</span>PPS Vietnam</a>
      <nav className="desktop-nav" aria-label="Điều hướng chính">{navigation.map(([id, title]) => <a key={id} href={'#' + id}>{title}</a>)}</nav>
      <a className="button header-cta" href="#consultation">Đăng ký tư vấn</a>
      <details className="mobile-nav">
        <summary>Menu</summary>
        <nav aria-label="Điều hướng di động">{navigation.map(([id, title]) =>
          <a key={id} href={'#' + id} onClick={event => event.currentTarget.closest('details')?.removeAttribute('open')}>{title}</a>)}
          <a href="#consultation" onClick={event => event.currentTarget.closest('details')?.removeAttribute('open')}>Đăng ký tư vấn</a>
        </nav>
      </details>
    </div>
  </header>
}

function Hero() {
  const lockup = useRef<HTMLSpanElement>(null)
  const [neuronLines, setNeuronLines] = useState<{ path: string; x: number; y: number }[]>([])

  useEffect(() => {
    const root = lockup.current
    if (!root) return
    const letters = [...root.querySelectorAll('.hero-word-letter')]
    const labels = [...root.querySelectorAll('.hero-neuron-labels > span')]
    const pill = root.querySelector('.hero-word')
    const sideLayout = window.matchMedia('(min-width: 901px)')

    function connectLetters() {
      if (!root || !pill) return
      const bounds = root.getBoundingClientRect()
      const pillBounds = pill.getBoundingClientRect()
      setNeuronLines(letters.map((letter, index) => {
        const glyph = letter.getBoundingClientRect()
        const label = labels[index].getBoundingClientRect()
        const above = index < 3
        const x = glyph.left + glyph.width / 2 - bounds.left
        const y = glyph.top + glyph.height * (above ? .18 : .81) - bounds.top
        if (sideLayout.matches) {
          const left = index < 2 || index === 3
          const startX = (left ? label.right : label.left) - bounds.left
          const startY = label.top + label.height / 2 - bounds.top
          const direction = left ? 1 : -1
          const clearance = [15, 1, 8, 8, 16, 2][index]
          const approachY = (above ? pillBounds.top - clearance : pillBounds.bottom + clearance) - bounds.top
          const approachX = (left ? pillBounds.left : pillBounds.right) - bounds.left - direction * 16
          const bendX = (startX + approachX) / 2
          const path = `M${startX} ${startY} C${bendX} ${startY} ${bendX} ${approachY} ${approachX} ${approachY} S${x} ${approachY} ${x} ${y}`
          return { path, x, y }
        }
        const startX = label.left + label.width / 2 - bounds.left
        const startY = (above ? label.bottom : label.top) - bounds.top
        const bend = startY + (y - startY) * .55
        return { path: `M${startX} ${startY} C${startX} ${bend} ${x} ${bend} ${x} ${y}`, x, y }
      }))
    }

    const observer = new ResizeObserver(connectLetters)
    for (const element of [root, ...letters, ...labels]) observer.observe(element)
    sideLayout.addEventListener('change', connectLetters)
    return () => {
      observer.disconnect()
      sideLayout.removeEventListener('change', connectLetters)
    }
  }, [])

  return <section className="hero campaign-hero" id="hero">
    <div className="wrap campaign-intro">
      <svg className="campaign-title-effects" aria-hidden="true" width="0" height="0">
        <defs>
          <filter id="campaign-title-outline" x="-25%" y="-35%" width="150%" height="180%" colorInterpolationFilters="sRGB">
            <feMorphology in="SourceAlpha" operator="dilate" radius="13 18" />
            <feGaussianBlur stdDeviation="5" />
            <feComponentTransfer result="outer">
              <feFuncA type="linear" slope="14" intercept="-6.3" />
            </feComponentTransfer>
            <feFlood floodColor="#ffda78" />
            <feComposite in2="outer" operator="in" result="gold" />
            <feMorphology in="SourceAlpha" operator="dilate" radius="10 15" />
            <feGaussianBlur stdDeviation="5" />
            <feComponentTransfer result="inner">
              <feFuncA type="linear" slope="14" intercept="-6.3" />
            </feComponentTransfer>
            <feFlood floodColor="#142e51" />
            <feComposite in2="inner" operator="in" result="navy" />
            <feMerge><feMergeNode in="gold" /><feMergeNode in="navy" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
      </svg>
      <p className="campaign-hook">Phương pháp <span className="campaign-hook-brand">ESCAPE</span> đặc trị triệt để những căn <mark>"bệnh"</mark> IELTS và học mãi không giỏi Tiếng Anh</p>
    </div>
    <div className="campaign-method-panel">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 aria-label="ESCAPE — Deep Processing Method">
            <span className="hero-subtitle">Deep Processing Method</span>
            <span className="hero-method-tagline">Hệ thống học tiếng Anh đột phá – ESCAPE</span>
            <span className="hero-brand-lockup" ref={lockup}><span className="hero-word"><span className="hero-word-letters">{Array.from('ESCAPE', (letter, index) => <span className="hero-word-letter" key={index}>{letter}</span>)}</span></span>
            <span className="hero-neuron-network" aria-hidden="true">
              <svg focusable="false">
                {neuronLines.map(({ path, x, y }, index) => <g key={index}><path d={path} /><circle cx={x} cy={y} r="2.5" /></g>)}
              </svg>
              <span className="hero-neuron-labels">
                <span><span><mark>20 giờ</mark> làm chủ hệ thống ngữ pháp IELTS</span></span>
                <span><span><mark>1 phút</mark> giải thích tại sao bạn không thể học được Tiếng Anh</span></span>
                <span><span><mark>Nhớ 50 từ</mark> mới 1 ngày</span></span>
                <span><span>Đặc trị <mark>"bệnh"</mark> nói ngắt ngứ, không trôi chảy</span></span>
                <span><span>Tăng <mark>1 band</mark> nghe/đọc trong 1 tuần</span></span>
                <span><span>Phát triển <mark>80 ý</mark> trong vòng 10 phút</span></span>
              </span>
            </span>
            </span>
          </h1>
        </div>
      </div>
      <div className="wrap campaign-actions">
        <div className="campaign-cta-ripple">
          <a className="button campaign-primary" href="#consultation">Nhận thông tin tài liệu, phương pháp học và tư vấn</a>
        </div>
      </div>
    </div>
  </section>
}

function WhyEscape() {
  return <section className="why wrap section-pad" id="why-escape" aria-labelledby="why-escape-title">
    <div className="overview-copy">
      <h2 id="why-escape-title"><em>ESCAPE</em> là gì?</h2>
      <p className="intro">ESCAPE là bộ sáu nguyên tắc dùng cho người Việt giúp bạn nhận ra điểm yếu của mình đang ở đâu và chọn cách luyện phù hợp, từ hiểu cấu trúc đến nghe lấy ý chính và phát triển ý.</p>
    </div>
    <div className="philosophy">
      <h3 className="brush-label">Triết lý</h3>
      <p>Học sâu – Kết nối<br />Vận dụng – Bứt phá</p>
    </div>
    <div className="overview-principles">
      <h3 className="brush-label"><span>6</span> nguyên tắc thành phần</h3>
      <div className="principle-grid">
        {principles.map(([letter, name, subtitle, id]) => <a className="principle" href={'#' + id} key={id}>
          <span aria-hidden="true">{letter}</span><strong>{name}</strong><small>{subtitle}</small>
        </a>)}
      </div>
    </div>

  </section>
}

function FAQ() {
  return <section id="faq" className="section-pad wrap faq"><div><div className="eyebrow"><span /> FAQ</div><h2>Câu hỏi thường gặp <span aria-hidden="true">?</span></h2></div>
    <div>{questions.map(([question, answer]) => <details key={question} name="escape-faq"><summary>{question}</summary><p>{answer}</p></details>)}</div>
  </section>
}

function readSource() {
  if (typeof window === 'undefined') return ''
  const source = new URLSearchParams(location.search).get('source')
  return methods.some(method => method.id === source) ? source ?? '' : ''
}

export default function App() {
  const [source, setSource] = useState('')
  function consultForMethod(event: MouseEvent<HTMLAnchorElement>, method: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    const url = new URL(location.href)
    url.searchParams.set('source', method)
    url.hash = 'consultation'
    history.pushState(null, '', url)
    setSource(method)
    document.getElementById('consultation')?.scrollIntoView()
  }
  useEffect(() => {
    const sync = () => setSource(readSource())
    sync()
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])
  return <><a href="#main" className="skip">Đến nội dung chính</a><Header /><main id="main">
    <Hero /><WhyEscape /><CreatorStory /><StudentStories /><EscapeChapterSlider onConsult={consultForMethod} /><StudentResults /><AcademicPerspectives />
    <CourseRoadmap /><FAQ /><Consultation source={source} />
    <ContactLinks />
    {import.meta.env.DEV && <ConsultationToastPreview />}
  </main><footer className="footer"><div className="wrap"><a href="#hero" className="brand"><span className="brand-mark" aria-hidden="true">P</span>PPS Vietnam</a><span>ESCAPE — Deep Processing Method</span>{privacyUrl && <a href={privacyUrl}>Chính sách bảo mật</a>}</div></footer></>
}
