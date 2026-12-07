import portrait from './assets/teacher-phuc-speaking-cutout.png'
import HeroPortrait from './HeroPortrait'
import './creator-story.css'

const highlights = [
  'Thạc sĩ TESOL UK, hơn 12 năm làm chương trình Cambridge và IELTS',
  'Đồng hành cùng hơn 10.000 học viên',
  'Làm diễn giả tại hơn 20 trường và học viện đối tác',
  'Chuyên gia chuẩn đoán khuyết điểm IELTS'
]

export default function CreatorStory() {
  return <section id="thay-phuc" className="creator-story" aria-labelledby="creator-story-title">
    <div className="wrap creator-story-layout">
      <div className="creator-story-copy">
        <h2 id="creator-story-title">Cha đẻ của ESCAPE<em>– thầy Nguyễn Hữu Phúc</em></h2>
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
