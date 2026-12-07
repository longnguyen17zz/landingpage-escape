import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { methods } from './methods'
import Demo from './Demo'
import './chapter-slider.css'

const chapters = ['essence', 'system', 'connect-vocabulary', 'articulate', 'push', 'expand'] as const

const copy = Object.fromEntries(methods.map(method => [method.id, method]))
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

type ConsultHandler = (event: MouseEvent<HTMLAnchorElement>, method: string) => void

function ChapterSection({ id, index, onConsult }: {
  id: typeof chapters[number]; index: number; onConsult: ConsultHandler
}) {
  const article = useRef<HTMLElement>(null)
  const connect = id === 'connect-vocabulary'
  const [listening, setListening] = useState(false)
  const method = copy[connect && listening ? 'connect-listening' : id]
  const prompt = chapterPrompts[method.id]
  const invitationEnd = prompt.invitation.lastIndexOf(' ') + 1
  const portrait = portraits['./assets/methods/' + method.id + '.webp']

  useEffect(() => {
    const card = article.current
    if (!card) return

    const measure = () => {
      card.style.setProperty('--chapter-card-height', card.offsetHeight + 'px')
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(card)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!connect) return
    function syncBranch() {
      const anchor = location.hash
      if (anchor === '#connect-listening' || anchor === '#connect-listening-example') setListening(true)
      if (anchor === '#connect-vocabulary' || anchor === '#connect-vocabulary-example') setListening(false)
    }

    function repeatLink(event: globalThis.MouseEvent) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      if (event.target instanceof Element && event.target.closest('a')?.getAttribute('href') === location.hash) syncBranch()
    }

    syncBranch()
    window.addEventListener('hashchange', syncBranch)
    document.addEventListener('click', repeatLink)
    return () => {
      window.removeEventListener('hashchange', syncBranch)
      document.removeEventListener('click', repeatLink)
    }
  }, [connect])

  return <article ref={article} className="chapter-slide" aria-labelledby={id + '-title'}>
    <div className="chapter-copy">
      <div className="chapter-kicker">
        <span className="chapter-number" aria-hidden="true">{index + 1}</span>
        <div>
          <p>{method.name} · {method.subtitle}</p>
          <h3 id={id + '-title'}>{prompt.question}</h3>
        </div>
      </div>
      <p className="chapter-solution">
        {prompt.invitation.slice(0, invitationEnd)}<span className="chapter-invitation-end">
          {prompt.invitation.slice(invitationEnd)}<span className="chapter-pointing-hand chapter-soon-icon" aria-hidden="true">🔜</span>
        </span>
      </p>
    </div>
    {portrait && <img className="chapter-portrait" src={portrait} alt="" width={600} height={600} loading="lazy" decoding="async" />}
    <div className="chapter-lab">
      {connect && <div className="chapter-choices chapter-subnav" role="group" aria-label="Chọn nhánh Connect">
        <button type="button" aria-pressed={!listening} onClick={() => setListening(false)}>Từ kết nối</button>
        <button type="button" aria-pressed={listening} onClick={() => setListening(true)}>Nghe kết nối</button>
      </div>}
      <Demo key={method.id} id={method.id} compact />
      <div className="chapter-links">
        <a className="button" href={'?source=' + method.id + '#consultation'} onClick={event => onConsult(event, method.id)}>Đăng ký tư vấn</a>
      </div>
    </div>
  </article>
}

export default function EscapeChapterSlider({ onConsult }: { onConsult: ConsultHandler }) {
  return <section id="escape-chapters" className="wrap chapter-slider" aria-labelledby="chapter-title">
    <h2 id="chapter-title">
      Đừng nghe chúng tôi nói. Hãy{' '}
      <span className="chapter-title-emphasis">kiểm chứng sáu nguyên tắc ESCAPE</span>.
    </h2>
    <p className="chapter-instruction">Cuộn xuống để xem lần lượt sáu nguyên tắc và thử ngay từng ví dụ.</p>
    <ol className="chapter-stack" role="list">
      {chapters.map((id, index) => <li key={id} role="listitem">
        <span className="chapter-anchor" id={id} />
        <span className="chapter-anchor" id={id + '-example'} />
        {id === 'system' && <span className="chapter-anchor" id="try-system" />}
        {id === 'connect-vocabulary' && <>
          <span className="chapter-anchor" id="connect-listening" />
          <span className="chapter-anchor" id="connect-listening-example" />
        </>}
        <ChapterSection id={id} index={index} onConsult={onConsult} />
      </li>)}
    </ol>
  </section>
}
