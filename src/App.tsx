import { useEffect, useState } from 'react'
import { methods } from './methods'
import Demo from './Demo'
import Consultation from './Consultation'
import StudentStories from './StudentStories'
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
        <p className="campaign-hook">Học mãi, vì sao đến lúc dùng <mark>vẫn bí?</mark></p>
        <p className="campaign-pitch">Sáu nguyên tắc dành cho người Việt giúp bạn hiểu cấu trúc, kết nối kiến thức và luyện đúng chỗ mình đang vướng.</p>
        <div className="campaign-actions">
          <a className="button campaign-primary" href="#consultation">Đăng ký tư vấn</a>
          <a className="campaign-trial" href="#pain-points">Thử một bài minh họa</a>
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
  ['Nghe được vài từ nhưng không hiểu cả câu', 'System', 'system'],
  ['Thuộc ngữ pháp nhưng đến lúc viết lại bí', 'Essence', 'essence'],
  ['Biết từ nhưng ngại mở lời', 'Articulate', 'articulate'],
  ['Nói hoặc viết được một câu rồi hết ý', 'Expand', 'expand'],
  ['Luyện nhiều nhưng vẫn chững lại', 'Push', 'push'],
]

function PainPoints() {
  return <section id="pain-points" className="campaign-pain section-pad" aria-labelledby="pain-title">
    <div className="wrap campaign-pain-grid">
      <div className="campaign-pain-intro">
        <span className="campaign-question" aria-hidden="true">?</span>
        <h2 id="pain-title">Bạn thường <em>mắc ở đâu?</em></h2>
        <p>Chọn điều bạn gặp nhiều nhất để thử cách luyện tương ứng.</p>
        <img className="campaign-pain-portrait" src={painPortrait} alt="" loading="lazy" />
      </div>
      <ul className="campaign-pain-list">
        {painPoints.map(([label, method, id]) =>
          <li key={id}><a href={'#' + id + '-example'}><strong>{label}</strong><span>{method}</span></a></li>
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
      <p className="intro">Cùng cảm thấy bí khi viết, nhưng mỗi người có thể vướng ở một khâu khác nhau. ESCAPE là bộ sáu nguyên tắc giúp bạn nhận ra khâu đó và chọn cách luyện phù hợp, từ hiểu cấu trúc đến nghe lấy ý chính và phát triển ý.</p>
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

function EscapeRail() {
  return <nav className="rail" aria-label="Điều hướng nguyên tắc">
    {principles.map(([letter, name, , id]) => <div className="rail-item" key={id}>
      <a href={'#' + id} aria-label={id === 'connect-vocabulary' ? 'Connect – Từ kết nối' : name}>{letter}</a>
      {id === 'connect-vocabulary' && <a href="#connect-listening" aria-label="Connect – Nghe kết nối">↳</a>}
    </div>)}
  </nav>
}

const methodVisuals: Record<string, string> = {
  essence: '❔', system: '🎧', 'connect-vocabulary': '🔗', 'connect-listening': '🎧',
  articulate: '💬', push: '🎯', expand: '✎',
}

const methodPortraits = import.meta.glob<string>('./assets/methods/*.webp', {
  eager: true, query: '?url', import: 'default',
})

function MethodSection({ method, onConsult }: { method: typeof methods[number], onConsult: (source: string) => void }) {
  const portrait = methodPortraits['./assets/methods/' + method.id + '.webp']
  const isEssence = method.id === 'essence'
  return <section className={'method method-' + method.id} id={method.id} data-method={method.id}>
    <div className="method-heading">
      <span className="method-letter" aria-hidden="true">{method.letter}</span>
      <div><h2>{method.name}</h2><p>{method.subtitle}</p></div>
    </div>
    {method.intro && <p className="method-intro">{method.intro}</p>}
    <div className="method-summary">
      {portrait
        ? <figure className="method-visual method-portrait">
          <img src={portrait} width={600} height={600} loading="lazy" decoding="async" alt="" />
          <span className="portrait-symbol" aria-hidden="true">{methodVisuals[method.id]}</span>
          {/* <figcaption>Ảnh minh họa AI</figcaption> */}
        </figure>
        : <div className="method-visual" aria-hidden="true"><span>{methodVisuals[method.id]}</span></div>}
      <div className="method-pain">
        <h3>Nỗi đau thường gặp</h3>
        {Array.isArray(method.pain)
          ? <ul className="method-pain-list">{method.pain.map(pain => <li key={pain}>{pain}</li>)}</ul>
          : <p>{method.pain}</p>}
        {isEssence && <><h3>Nguyên nhân</h3><p>{method.cause}</p></>}
      </div>
      <div className="solution"><h3>Giải pháp {method.name}</h3><p>{method.solution}</p></div>
    </div>
    <div className="method-example" id={method.id + '-example'}>
      <h3 className="brush-label">Ví dụ minh họa</h3>
      <div className="lab-card"><p>{method.example}</p><Demo id={method.id} /></div>
    </div>
    <div className="method-practice">
      <h3 className="brush-label">Quy trình luyện tập</h3>
      <ol className="practice">
        {method.practice.map(step => typeof step === 'string'
          ? <li key={step}>{step}</li>
          : <li key={step.label}><div><strong>{step.label}</strong><span className="practice-detail">{step.detail}</span></div></li>)}
      </ol>
    </div>
    <div className="method-value">
      <div><h3>Giá trị khi luyện tập</h3><p>{method.value}</p>
        {method.note && <p className="method-note">{method.note}</p>}
        {method.id === 'connect-vocabulary' && <p className="method-note">Trải nghiệm trực tuyến hiện chưa mở trên trang này.</p>}
      </div>
      <div className="method-actions">
        {isEssence && <a className="method-next" href="#system">Tiếp theo · S — System</a>}
        <a className="button secondary" href={'?source=' + method.id + '#consultation'} onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
          event.preventDefault()
          const url = new URL(location.href)
          url.searchParams.set('source', method.id)
          url.hash = 'consultation'
          history.pushState(null, '', url)
          onConsult(method.id)
          document.getElementById('consultation')?.scrollIntoView()
        }}>{isEssence ? 'Đăng ký tư vấn lộ trình ESCAPE' : 'Tư vấn về ' + method.subtitle.toLocaleLowerCase('vi')}</a>
      </div>
    </div>
  </section>
}

function Teachers() {
  return <section id="teachers" className="section-pad teachers">
    <div className="wrap"><div className="eyebrow"><span /> ĐỘI NGŨ GIẢNG DẠY</div><h2>Hai người dẫn đường</h2>
      <div className="teachers-grid">
        <article><div className="monogram" aria-hidden="true">P</div><div><h3>Thầy Nguyễn Hữu Phúc</h3><p>Người nghiên cứu, xây dựng và giảng dạy ESCAPE. Thầy có 20 năm kinh nghiệm giảng dạy theo thông tin PPS Vietnam cung cấp.</p></div></article>
        <article><div className="monogram" aria-hidden="true">R</div><div><h3>Thầy Riley</h3><p>Tham gia giảng dạy ESCAPE. Theo thông tin PPS Vietnam cung cấp, thầy từng là giám khảo IELTS.</p></div></article>
      </div>
    </div>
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
  useEffect(() => {
    const sync = () => setSource(readSource())
    sync()
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])
  return <><a href="#main" className="skip">Đến nội dung chính</a><Header /><main id="main">
    <Hero /><PainPoints /><WhyEscape /><StudentStories />
    <div className="wrap learning-layout"><EscapeRail /><div className="method-list">
      {methods.map(method => <MethodSection key={method.id} method={method} onConsult={setSource} />)}
    </div></div>
    <Teachers /><FAQ /><Consultation source={source} />
  </main><footer className="footer"><div className="wrap"><a href="#hero" className="brand"><span className="brand-mark" aria-hidden="true">P</span>PPS Vietnam</a><span>ESCAPE — Deep Processing Method</span>{privacyUrl && <a href={privacyUrl}>Chính sách bảo mật</a>}</div></footer></>
}
