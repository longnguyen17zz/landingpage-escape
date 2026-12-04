import portrait from './assets/teacher-phuc-speaking-cutout.png'
import { useRef, useState } from 'react'
import HeroPortrait from './HeroPortrait'
import './creator-story.css'

const highlights = [
  'Thạc sĩ TESOL, hơn 12 năm làm chương trình Cambridge và IELTS',
  'Đồng hành cùng hơn 10.000 học viên',
  'Hợp tác cùng hơn 20 trường và học viện đối tác',
]

export default function CreatorStory() {
  const [expanded, setExpanded] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const toggle = <button ref={toggleRef} className="creator-story-toggle" type="button" aria-expanded={expanded} aria-controls="creator-story-details" onClick={() => {
    setExpanded(!expanded)
    requestAnimationFrame(() => toggleRef.current?.focus({ preventScroll: !expanded }))
  }}>
    {expanded ? 'Thu gọn' : 'Đọc thêm'}
  </button>
  return <section id="thay-phuc" className="creator-story" aria-labelledby="creator-story-title">
    <div className="wrap creator-story-layout">
      <div className="creator-story-copy">
        <h2 id="creator-story-title">Cha đẻ của ESCAPE<em>– thầy Nguyễn Hữu Phúc</em></h2>
        <div className="creator-story-problem">
        <p><strong className="creator-story-problem-label">Vì sao thầy Phúc xây dựng ESCAPE?</strong> Qua nhiều năm đứng lớp, thầy nhận ra nhiều học viên thường vướng ở cùng những chỗ.</p>
        <div id="creator-story-details" className="creator-story-details" data-expanded={expanded}>
        <ul className="creator-story-pains">
          <li>
            <span className="creator-story-preview-line">
              <span className="creator-story-preview-text">Học mãi, luyện đều nhưng điểm IELTS vẫn chững lại.</span>
              {!expanded && toggle}
            </span>
          </li>
          <li>Nghe từ nào hiểu từ đó nhưng vẫn bỏ lỡ ý chính.</li>
          <li>Nghẹn ý trong đầu, biết mình muốn nói gì mà vẫn khó diễn đạt.</li>
          <li>…</li>
        </ul>
        <p>Từ những <strong>“căn bệnh IELTS”</strong> ấy, <strong>ESCAPE</strong>  ra đời như một phác đồ đặc trị giúp bẻ gãy điểm nghẽn và chữa dứt điểm bế tắc cho người học IELTS.{expanded && <> {toggle}</>}</p>
        </div>
        </div>
        <HeroPortrait mobile />
        <ul>
          {highlights.map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}
        </ul>
      </div>
      <figure className="creator-story-visual">
        <div className="creator-story-portrait">
          <img src={portrait} alt="Ảnh minh họa thầy Phúc mặc vest xanh và cầm micro phát biểu" width={1312} height={1199} loading="lazy" decoding="async" />
        </div>
        <blockquote>Tiếng Anh không khó ở việc bạn biết bao nhiêu từ, mà ở cách bạn xâu chuỗi, nâng cấp tư duy và mở rộng dòng chảy ý tưởng.</blockquote>
      </figure>
    </div>
  </section>
}
