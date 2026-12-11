import { useEffect, useRef } from 'react'
import './student-results.css'

const results = [
  { score: '8.0', name: 'Nguyễn Trọng Quý', school: 'Trường THCS Nguyễn Du', speaker: 'Quý', quote: 'Phần em nhớ nhất là Push. Khi làm lại bài Nghe hoặc Đọc mà vẫn vướng cùng một đoạn, em có thể quay lại đúng chỗ đó để xem mình bỏ sót gì. Nếu thử lại vẫn chưa hiểu, em biết mình cần hỏi ở đâu. Cách luyện này giúp em tập trung vào phần mình còn yếu thay vì cứ làm thêm đề. Kết quả thi của em là 9.0 ở cả Listening và Reading.' },
  { score: '7.5', name: 'Nguyễn Anh Nhật Minh', school: 'Trường THCS Nguyễn Du', speaker: 'Anh Nhật Minh', quote: 'Em ấn tượng với System vì thầy cô hướng dẫn em nghe từ được nhấn để hiểu người nói muốn nhấn mạnh điều gì. Hồi trước, có lúc em nghe ra từng từ mà vẫn chưa nắm được ý của cả câu. Khi em hiểu sai, thầy cô góp ý nhẹ nhàng và chỉ chỗ cần nghe lại. Em thấy tự tin hơn khi thử lại vì biết mình đang cần sửa gì.' },
  { score: '7.5', name: 'Đỗ Minh Quân', school: 'Học viện Tài chính', speaker: 'Minh Quân', quote: 'Trước đây em hay gặp cảnh hôm nay học từ mới, hôm sau đã quên. Với Connect, em thử nối các từ thành một câu chuyện. Khi nhớ lại cảnh trong câu chuyện, em dễ nhớ từ nào đi với chi tiết nào hơn. Em cũng thích cách thầy cô sửa lỗi nhẹ nhàng vì em có thể thử tiếp mà không thấy áp lực mỗi khi quên một từ.' },
  { score: '7.5', name: 'Bùi Gia Tiến', school: 'Đại học Ngoại thương', photo: '/student-stories/bui-gia-tien.webp', speaker: 'Gia Tiến', quote: 'Em thích nhất Essence. Trước đây em nhớ quy tắc ngữ pháp nhưng đến lúc nói vẫn khó chọn cấu trúc hợp với ý mình. Em ấn tượng với cách thầy cô đặt hai cách diễn đạt cạnh nhau trong cùng một tình huống để em thấy nghĩa thay đổi ở đâu. Nhờ hiểu vì sao mình chọn cấu trúc đó, em thấy tự tin hơn khi dùng tiếng Anh trong giao tiếp.' },
  { score: '8.0', name: 'Phạm Vũ Hải', school: 'Học viên PPS Việt Nam', photo: '/student-stories/pham-vu-hai.webp', speaker: 'Vũ Hải', quote: 'Expand là phần em thấy sát với khó khăn của mình nhất. Trước đây em hay trả lời được một câu rồi không biết nói gì thêm. Khi tập tự đặt câu hỏi quanh một ý, em có cách để mở rộng và nói tiếp. Em thích vì có thể đem cách luyện đó ra dùng cả khi nói và viết.' },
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
    let mouseOver = false

    function pauseOnMouse(event: PointerEvent) {
      if (event.pointerType === 'mouse') mouseOver = true
    }

    function resumeOnMouse(event: PointerEvent) {
      if (event.pointerType === 'mouse') mouseOver = false
    }

    function tick(time: number) {
      const elapsed = previous ? Math.min(time - previous, 40) : 0
      previous = time
      if (inView && !mouseOver && time >= manualUntil.current && !list!.matches(':focus-visible')) {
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
    list.addEventListener('pointerenter', pauseOnMouse)
    list.addEventListener('pointerleave', resumeOnMouse)
    motion.addEventListener('change', sync)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      list.removeEventListener('pointerenter', pauseOnMouse)
      list.removeEventListener('pointerleave', resumeOnMouse)
      motion.removeEventListener('change', sync)
    }
  }, [])

  const hold = () => { manualUntil.current = performance.now() + 250 }

  return <section id="student-results" className="student-results" aria-labelledby="student-results-title">
    <div className="wrap student-results-heading">
      <h2 id="student-results-title">Kết quả và học viên đã nói gì khi học qua ESCAPE</h2>
    </div>
    <ul ref={rail} className="student-results-rail" id="student-results-rail" aria-label="Kết quả và chia sẻ của học viên" tabIndex={0}
      onPointerMove={event => { if (event.pointerType === 'touch') hold() }} onWheel={hold}>
      {[0, 1, 2].flatMap(pass => results.map(({ score, name, school, speaker, quote, photo }, index) =>
        <li key={pass + name} className={pass ? 'student-result-repeat' : undefined} aria-hidden={pass ? true : undefined} inert={pass > 0}>
        <figure className="student-result" data-featured={index === 0}>
          <p className="student-result-score"><strong>{score}</strong> IELTS</p>
          {quote && <blockquote className="student-result-feedback">
              <strong>{speaker} chia sẻ</strong>
            <p>“{quote}”</p>
          </blockquote>}
          <figcaption>
            <img src={photo ?? '/student-stories/testimonial-' + (index + 1) + '.webp'} alt="" width={52} height={52} loading="lazy" decoding="async" />
            <div><strong>{name}</strong>{school && <span>{school}</span>}</div>
          </figcaption>
        </figure>
      </li>))}
    </ul>
  </section>
}
