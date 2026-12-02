import { useEffect, useState, type MouseEvent } from 'react'
import { methods } from './methods'
import Demo from './Demo'
import Consultation from './Consultation'
import StudentStories from './StudentStories'
import StudentResults from './StudentResults'
import Teachers from './Teachers'
import EscapeChapterSlider from './EscapeChapterSlider'
import { privacyUrl } from './lead'
import HeroPortrait from './HeroPortrait'
import painPortrait from './assets/methods/essence.webp'
import './styles.css'
import './campaign.css'

const navigation = [
  ['why-escape', 'ESCAPE là gì?'], ['principles', '6 nguyên tắc'],
  ['stories', 'Chia sẻ học viên'], ['teachers', 'Hai thầy'], ['faq', 'FAQ'],
]

const principles = [
  ['E', 'Essence', 'Hiểu bản chất', 'essence'],
  ['S', 'System', 'Nghe hệ ngôn ngữ', 'system'],
  ['C', 'Connect', 'Kết nối ngôn ngữ', 'connect-vocabulary'],
  ['A', 'Articulate', 'Nói giải thích', 'articulate'],
  ['P', 'Push', 'Nghe ép, đọc ép', 'push'],
  ['E', 'Expand', 'Phát triển ý', 'expand'],
]

const questions = [
  ['ESCAPE là gì?', 'ESCAPE là hệ thống phương pháp học tiếng Anh được nghiên cứu dành riêng cho người Việt, gồm Essence, System, Connect, Articulate, Push và Expand.'],
  ['ESCAPE dành cho ai?', 'Trang này dành cho học sinh lớp 9–12, phụ huynh, sinh viên và người muốn xây lại nền tảng tiếng Anh.'],
  ['Mất gốc có tìm hiểu ESCAPE được không?', 'Có. Bạn có thể bắt đầu bằng các ví dụ minh họa và tìm hiểu cách luyện phù hợp với khó khăn hiện tại.'],
  ['Có cần điểm IELTS để bắt đầu?', 'Bạn có thể khám phá các minh họa ngay trên trang mà không cần cung cấp điểm IELTS.'],
  ['Tôi có thể trải nghiệm phương pháp ở đâu?', 'Các minh họa tương tác nằm trong từng khối nguyên tắc trên trang.'],
  ['Cần học trong bao lâu?', 'Thời gian phụ thuộc nền tảng, mục tiêu và cách luyện tập của mỗi người.'],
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
  return <section className="hero campaign-hero" id="hero">
    <div className="wrap hero-grid">
      <div className="hero-copy">
        <h1 aria-label="ESCAPE — Deep Processing Method"><span className="hero-word">ESCAPE</span><span className="hero-subtitle">Deep Processing Method</span></h1>
        <p className="campaign-hook">Luyện IELTS đều mà <mark>vẫn chững lại?</mark></p>
        <p className="campaign-pitch">Điều níu chân bạn ở lại đây chính là câu trả lời.</p>
        <div className="campaign-actions">
          <a className="button campaign-primary" href="#consultation">Đăng ký tư vấn</a>
          <a className="campaign-trial" href="#pain-points">Chọn chỗ bạn đang vướng</a>
        </div>
      </div>
      <HeroPortrait />
    </div>
    <nav className="wrap campaign-index" aria-label="Sáu nguyên tắc ESCAPE">
      {principles.map(([letter, name, , id]) => <a key={id} href={'#' + id}><span aria-hidden="true">{letter}</span>{name}</a>)}
    </nav>
  </section>
}

const painPoints = [
  ['Học từ mãi không nhớ', 'Connect', 'connect-vocabulary'],
  ['Nghe được vài từ nhưng vẫn mất ý chính', 'Thử Listening', 'system', '#try-system'],
  ['Thuộc ngữ pháp nhưng đến lúc viết lại bí', 'Essence', 'essence'],
  ['Biết từ nhưng ngại mở lời', 'Articulate', 'articulate'],
  ['Nói hoặc viết được một câu rồi hết ý', 'Expand', 'expand'],
  ['Luyện nhiều nhưng vẫn chững lại', 'Push', 'push'],
]

function PainPoints() {
  return <section id="pain-points" className="campaign-pain section-pad" aria-labelledby="pain-title">
    <div className="wrap campaign-pain-grid">
      <div className="campaign-pain-intro">
        {/* <span className="campaign-question" aria-hidden="true">?</span> */}
        <h2 id="pain-title">Bạn thường <em>mắc ở đâu?</em></h2>
        <p>Lần gần nhất luyện IELTS, bạn mắc ở đâu? Chọn một tình huống giống bạn nhất.</p>
        <img className="campaign-pain-portrait" src={painPortrait} alt="" loading="lazy" />
      </div>
      <ul className="campaign-pain-list">
        {painPoints.map(([label, method, id, target]) =>
          <li key={id}><a href={target ?? ('#' + id + '-example')}><strong>{label}</strong><span>{method}</span></a></li>
        )}
      </ul>
    </div>
  </section>
}

function WhyEscape() {
  return <section className="why wrap section-pad" id="why-escape">
    <div className="overview-copy">
      <div className="eyebrow"><span /> TRIẾT LÝ PHƯƠNG PHÁP</div>
      <h2><em>ESCAPE</em> là gì?</h2>
      <p className="intro">ESCAPE là bộ sáu nguyên tắc dùng cho người Việt giúp bạn nhận ra điểm yếu của mình đang ở đâu và chọn cách luyện phù hợp, từ hiểu cấu trúc đến nghe lấy ý chính và phát triển ý.</p>
    </div>
    <div className="philosophy">
      <h3 className="brush-label">Triết lý</h3>
      <p>Học sâu – Kết nối<br />Vận dụng – Bứt phá</p>
    </div>
    <div className="overview-principles" id="principles">
      <h3 className="brush-label"><span>6</span> nguyên tắc thành phần</h3>
      <div className="principle-grid" aria-label="Sáu nguyên tắc">
        {principles.map(([letter, name, subtitle, id]) => <a className="principle" href={'#' + id} key={id}><span>{letter}</span><strong style={{fontSize: "1.3rem"}}>{name}</strong><small>{subtitle}</small></a>)}
      </div>
    </div>
    <details className="overview-example"><summary>Ví dụ về phản xạ của người Việt khi học tiếng Anh</summary><p>Tôi muốn gặp bố tôi. Dịch từng từ rồi xử lý ngữ pháp có thể làm gián đoạn phản xạ. Hãy luyện kết nối ý nghĩa với cấu trúc. <strong lang="en">I want to see my father.</strong></p></details>
  </section>
}

function FAQ() {
  return <section id="faq" className="section-pad wrap faq"><div><div className="eyebrow"><span /> FAQ</div><h2>Câu hỏi thường gặp <span aria-hidden="true">?</span></h2></div>
    <div>{questions.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}</summary><p>{answer}</p></details>)}</div>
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
    <Hero /><PainPoints /><WhyEscape /><StudentStories /><EscapeChapterSlider onConsult={consultForMethod} /><StudentResults />
    <Teachers /><FAQ /><Consultation source={source} />
  </main><footer className="footer"><div className="wrap"><a href="#hero" className="brand"><span className="brand-mark" aria-hidden="true">P</span>PPS Vietnam</a><span>ESCAPE — Deep Processing Method</span>{privacyUrl && <a href={privacyUrl}>Chính sách bảo mật</a>}</div></footer></>
}
