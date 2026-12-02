import { useEffect, useRef } from 'react'
import './student-results.css'

const results = [
  { score: '8.0', name: 'Nguyễn Trọng Quý', school: 'Trường THCS Nguyễn Du', quote: 'Em nghĩ kỹ năng Viết của em tiến bộ nhiều nhất, vì hồi trước em không viết nhiều. Em nghĩ mình thực sự đã tiến bộ nhiều, đặc biệt là ở phần phân tích biểu đồ. Khi nhìn một biểu đồ, em đã biết cách tiếp cận và biết cần viết gì, thay vì mất nhiều thời gian mới tìm ra nên giải thích theo hướng nào cho rõ.' },
  { score: '7.5', name: 'Nguyễn Anh Nhật Minh', school: 'Trường THCS Nguyễn Du', quote: 'Thầy cô không bao giờ làm tụi con cảm thấy xấu hổ khi tụi con mắc lỗi. Thầy cô sửa lỗi cho tụi con một cách nhẹ nhàng và rất có ích. Nhờ vậy mà tụi con dễ dàng rút kinh nghiệm hơn từ những lỗi sai của mình. Con cảm thấy tự tin hơn nhiều, vì con hiểu rằng sai là một phần của việc học.' },
  { score: '7.5', name: 'Đỗ Minh Quân', school: 'Học viện Tài chính', quote: 'Các thầy cô luôn tận tâm, sẵn sàng giúp đỡ và sửa lỗi một cách nhẹ nhàng, giúp em không bị áp lực mà vẫn học được hiệu quả. Sự kiên nhẫn và thái độ nhiệt tình của các thầy cô giúp em cảm thấy mình luôn được hỗ trợ, tạo động lực để em tiếp tục cố gắng và cải thiện bản thân một cách tự nhiên và hiệu quả' },
  { score: '7.0', name: 'Phạm Ngọc Anh', school: 'Đại học Kinh tế Quốc dân', quote: 'Chương trình học được thiết kế linh hoạt, vừa tập trung vào việc nâng cao kỹ năng giao tiếp, vừa củng cố nền tảng ngữ pháp. Nhờ sự hướng dẫn nhiệt tình và sát sao, em không chỉ tiến bộ rõ rệt mà còn tự tin hơn rất nhiều trong việc sử dụng tiếng Anh ở mọi tình huống.' },
  { score: '7.5', name: 'Nguyễn Quốc Nhật Minh', school: 'Đại học Bách Khoa', quote: 'PPS VietNam mang đến cho em một trải nghiệm học tập tuyệt vời với đội ngũ giáo viên tận tâm và phương pháp giảng dạy hiệu quả. Nhờ đó, em không chỉ cải thiện kỹ năng tiếng Anh mà còn tự tin hơn trong giao tiếp hàng ngày.' },
]

export default function StudentResults() {
  const rail = useRef<HTMLUListElement>(null)
  const manualUntil = useRef(0)

  useEffect(() => {
    const list = rail.current
    if (!list) return
    const first = list.children[0] as HTMLElement
    const repeat = list.children[results.length] as HTMLElement
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let previous = 0
    let remainder = 0
    let inView = false

    function tick(time: number) {
      const elapsed = previous ? Math.min(time - previous, 40) : 0
      previous = time
      if (inView && time >= manualUntil.current && !list!.matches(':hover, :focus-within')) {
        remainder += elapsed * .033
        const pixels = Math.floor(remainder)
        if (pixels) {
          remainder -= pixels
          const cycle = repeat.offsetLeft - first.offsetLeft
          if (cycle > 0) list!.scrollLeft = (list!.scrollLeft + pixels) % cycle
        }
      }
      frame = requestAnimationFrame(tick)
    }

    function sync() {
      cancelAnimationFrame(frame)
      previous = 0
      if (inView && !motion.matches) frame = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync() })
    observer.observe(list)
    motion.addEventListener('change', sync)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      motion.removeEventListener('change', sync)
    }
  }, [])

  const hold = () => { manualUntil.current = performance.now() + 3500 }

  return <section id="student-results" className="student-results" aria-labelledby="student-results-title">
    <div className="wrap student-results-heading">
      <h2 id="student-results-title">Kết quả thi thật của học viên khi học qua ESCAPE</h2>
    </div>
    <ul ref={rail} className="student-results-rail" id="student-results-rail" aria-label="Kết quả và chia sẻ của học viên" tabIndex={0}
      onPointerDown={hold} onPointerMove={event => { if (event.pointerType === 'touch') hold() }} onPointerUp={hold} onWheel={hold}>
      {[0, 1, 2].flatMap(pass => results.map(({ score, name, school, quote }, index) =>
        <li key={pass + name} className={pass ? 'student-result-repeat' : undefined} aria-hidden={pass ? true : undefined} inert={pass > 0}>
        <figure className="student-result" data-featured={index === 0}>
          <p className="student-result-score"><strong>{score}</strong> IELTS</p>
          <blockquote><p>{quote}</p></blockquote>
          <figcaption>
            <img src={'/student-stories/testimonial-' + (index + 1) + '.webp'} alt="" width={52} height={52} loading="lazy" decoding="async" />
            <div><strong>{name}</strong><span>{school}</span></div>
          </figcaption>
        </figure>
      </li>))}
    </ul>
  </section>
}
