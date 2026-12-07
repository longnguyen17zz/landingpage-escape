import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { methods } from './methods'
import Demo from './Demo'
import Consultation from './Consultation'
import StudentStories from './StudentStories'
import StudentResults from './StudentResults'
import CourseRoadmap from './CourseRoadmap'
import EscapeChapterSlider from './EscapeChapterSlider'
import { privacyUrl } from './lead'
import HeroPortrait from './HeroPortrait'
import CreatorStory from './CreatorStory'
import './styles.css'
import './campaign.css'

const navigation = [
  ['escape-chapters', '6 nguyên tắc'],
  ['stories', 'Chia sẻ học viên'], ['faq', 'FAQ'],
]

const principles = [
  ['E', 'Essence', 'Ngữ pháp hiểu bản chất', 'essence', 'Mục tiêu 20 giờ để làm chủ hệ thống ngữ pháp'],
  ['S', 'System', 'Nghe hệ ngôn ngữ', 'system', 'Thử 1 phút để phá bẫy học theo cách cũ'],
  ['C', 'Connect', 'Kết nối ngôn ngữ', 'connect-vocabulary', 'Luyện ghi nhớ 50 từ mới mỗi ngày một cách khoa học'],
  ['A', 'Articulate', 'Nói giải thích', 'articulate', 'Đặc trị “bệnh” nói ngắt ngứ, thiếu trôi chảy'],
  ['P', 'Push', 'Nghe ép, đọc ép', 'push', 'Mục tiêu luyện Nghe/Đọc: tăng 1 band trong 1 tuần'],
  ['E', 'Expand', 'Phát triển ý', 'expand', 'Đặc trị “bệnh” bí ý khi nói'],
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

    function connectLetters() {
      if (!root) return
      const bounds = root.getBoundingClientRect()
      setNeuronLines(letters.map((letter, index) => {
        const glyph = letter.getBoundingClientRect()
        const label = labels[index].getBoundingClientRect()
        const above = index < 3
        const startX = label.left + label.width / 2 - bounds.left
        const startY = (above ? label.bottom : label.top) - bounds.top
        const x = glyph.left + glyph.width / 2 - bounds.left
        const y = glyph.top + glyph.height * (above ? .18 : .81) - bounds.top
        const bend = startY + (y - startY) * .55
        return { path: `M${startX} ${startY} C${startX} ${bend} ${x} ${bend} ${x} ${y}`, x, y }
      }))
    }

    const observer = new ResizeObserver(connectLetters)
    for (const element of [root, ...letters, ...labels]) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return <section className="hero campaign-hero" id="hero">
    <div className="wrap hero-grid">
      <div className="hero-copy">
        <p className="campaign-hook">Khóa học IELTS ESCAPE: Giải pháp <mark>"đặc trị"</mark> mất gốc và nâng band toàn diện</p>
        <h1 aria-label="ESCAPE — Deep Processing Method"><span className="hero-brand-lockup" ref={lockup}><span className="hero-word"><span className="hero-word-letters">{Array.from('ESCAPE', (letter, index) => <span className="hero-word-letter" key={index}>{letter}</span>)}</span></span>
          <span className="hero-neuron-network" aria-hidden="true">
            <svg focusable="false">
              {neuronLines.map(({ path, x, y }, index) => <g key={index}><path d={path} /><circle cx={x} cy={y} r="2.5" /></g>)}
            </svg>
            <span className="hero-neuron-labels">
              <span><span><mark>20 giờ</mark> làm chủ ngữ pháp IELTS</span></span>
              <span><span><mark>1 phút</mark> thay đổi tư duy cũ</span></span>
              <span><span><mark>thuộc 50 từ</mark> mới 1 ngày</span></span>
              <span><span> Đánh bay<mark>nói ngắt ngứ</mark></span></span>
              <span><span><mark>Tăng band</mark> trong 1 vận dụng</span></span>
              <span><span>Khắc phục <mark>bí ý, bí từ</mark></span></span>
            </span>
          </span>
        </span><span className="hero-subtitle">Deep Processing Method</span></h1>
        {/* <p className="campaign-pitch">Đừng để bệnh IELTS làm cản đường bạn.</p> */}
      </div>
      <HeroPortrait />
    </div>
    <nav className="wrap campaign-index" aria-label="Sáu nguyên tắc ESCAPE">
      {principles.map(([letter, name, subtitle, id, detail]) => <a key={id} href={'#' + id}>
        <strong><span aria-hidden="true">{letter}</span>{name}</strong>
        <small className="campaign-index-note">{subtitle}</small>
        <small className="campaign-index-detail">{detail.split(/(20 giờ|1 phút|50 từ|bệnh|1 band)/gi).map((part, index) =>
          index % 2 ? <mark key={index}>{part}</mark> : part
        )}</small>
      </a>)}
    </nav>
    <div className="wrap campaign-actions">
      <a className="button campaign-primary" href="#consultation">Đăng ký tư vấn</a>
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
    <Hero /><CreatorStory /><StudentStories /><EscapeChapterSlider onConsult={consultForMethod} /><StudentResults />
    <CourseRoadmap /><FAQ /><Consultation source={source} />
  </main><footer className="footer"><div className="wrap"><a href="#hero" className="brand"><span className="brand-mark" aria-hidden="true">P</span>PPS Vietnam</a><span>ESCAPE — Deep Processing Method</span>{privacyUrl && <a href={privacyUrl}>Chính sách bảo mật</a>}</div></footer></>
}
