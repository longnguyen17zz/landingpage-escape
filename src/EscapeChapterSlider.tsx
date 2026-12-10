import { useEffect, useRef, type MouseEvent } from 'react'
import { methods } from './methods'
import Demo from './Demo'
import './chapter-slider.css'

const chapters = ['essence', 'system', 'connect-vocabulary', 'articulate', 'push', 'expand'] as const

const copy = Object.fromEntries(methods.map(method => [method.id, method]))
const portraits = import.meta.glob<string>('./assets/methods/*.webp', {
  eager: true, query: '?url', import: 'default',
})
const chapterPrompts: Record<string, { question: string; invitation: string }> = {
  essence: { question: 'Cùng một ý tưởng, tại sao có người viết được band cao hơn?', invitation: 'Cùng xem ESCAPE đã làm gì để thay đổi tư duy của bạn.' },
  system: { question: 'Không cần nghe hiểu từng từ, vẫn có thể nắm bắt cả bài nghe?', invitation: 'Thử nhìn chủ đề để đoán ý cả đoạn trước. Khi nghe, bạn dùng dự đoán đó để kiểm tra rồi mới chú ý đến chi tiết.' },
  'connect-vocabulary': { question: 'Tại sao phải học từng từ khi bạn có thể ghi nhớ nhiều từ cùng một lúc?', invitation: 'Hãy học từ theo cách kể chuyện, các mảnh ghép từ sẽ ghép vào trí não.' },
  articulate: { question: 'Quên từ không có nghĩa là phải ngừng nói!', invitation: 'Cùng xem ESCAPE đưa ra cho bạn hướng giải quyết như thế nào!' },
  push: { question: 'Làm hàng trăm đề, tại sao band vẫn giậm chân?', invitation: 'Thử xem khi nào nên nghe lại, khi nào nên xin gợi ý đúng đoạn bạn đang vướng.' },
  expand: { question: 'Chỉ từ một ý, bạn có thể nói được bao xa?', invitation: 'Bài viết của bạn ngắn tũn không phải do bạn bí ý mà do bạn chưa biết cách triển khai mở rộng.' },
}

type ConsultHandler = (event: MouseEvent<HTMLAnchorElement>, method: string) => void

function ChapterSection({ id, index, onConsult }: {
  id: typeof chapters[number]; index: number; onConsult: ConsultHandler
}) {
  const article = useRef<HTMLElement>(null)
  const method = copy[id]
  const demoId = id === 'system' ? 'connect-listening' : method.id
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
      <Demo id={demoId} compact />
      <div className="chapter-links">
        <a className="button" href={'?source=' + method.id + '#consultation'} onClick={event => onConsult(event, method.id)}>Nhận phương pháp học</a>
      </div>
    </div>
  </article>
}

export default function EscapeChapterSlider({ onConsult }: { onConsult: ConsultHandler }) {
  return <section id="escape-chapters" className="wrap chapter-slider" aria-labelledby="chapter-title">
    <h2 id="chapter-title">
      Đừng nghe chúng tôi nói. Hãy{' '}
      <span className="chapter-title-emphasis">kiểm chứng 6 nguyên tắc ESCAPE</span>.
    </h2>
    <p className="chapter-instruction">Cuộn xuống để xem lần lượt sáu nguyên tắc và thử ngay từng ví dụ.</p>
    <ol className="chapter-stack" role="list">
      {chapters.map((id, index) => <li key={id} role="listitem">
        <span className="chapter-anchor" id={id} />
        <span className="chapter-anchor" id={id + '-example'} />
        {id === 'system' && <>
          <span className="chapter-anchor" id="try-system" />
          <span className="chapter-anchor" id="connect-listening" />
          <span className="chapter-anchor" id="connect-listening-example" />
        </>}
        <ChapterSection id={id} index={index} onConsult={onConsult} />
      </li>)}
    </ol>
  </section>
}
