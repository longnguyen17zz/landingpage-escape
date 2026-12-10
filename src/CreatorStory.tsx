import HeroPortrait from './HeroPortrait'
import './creator-story.css'

const highlights = [
  'Thạc sĩ nghiên cứu giảng dạy phương pháp học Tiếng Anh Anh Quốc - Thụy Sĩ',
  'Thạc sĩ giáo dục của Anh Quốc - Thụy Sĩ',
  'Diễn giả hàng đầu tại top trường Đại học và Học viện tại Việt Nam',
  'Giám đốc học thuật chương trình giáo dục Oxford tại nhiều trường quốc tế'
]

export default function CreatorStory() {
  return <section id="thay-phuc" className="creator-story" aria-labelledby="creator-story-title">
    <div className="wrap creator-story-layout">
      <div className="creator-story-copy">
        <h2 id="creator-story-title">Cha đẻ của ESCAPE<em>– thầy Thạc Sĩ Nguyễn Hữu Phúc</em></h2>
        <ul>
          {highlights.map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}
        </ul>
      </div>
      <div className="creator-story-visual">
        <HeroPortrait />
        <blockquote>Đừng học quá chăm chỉ hãy học một cách thông minh và đúng phương pháp.</blockquote>
      </div>
    </div>
  </section>
}
