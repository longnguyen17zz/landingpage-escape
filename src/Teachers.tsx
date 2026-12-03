import phuc from './assets/teacher-profile-phuc.webp'
import riley from './assets/teacher-profile-riley.webp'
import './teachers.css'

const profiles = [
  {
    id: 'phuc',
    name: 'Thầy Nguyễn Hữu Phúc',
    display: 'Phúc',
    portrait: phuc,
    title: 'Người nghiên cứu và xây dựng ESCAPE',
    summary: 'Thầy Phúc giúp bạn nhìn ra chỗ đang vướng và chọn cách luyện để vận dụng tiếng Anh vào thực tế.',
    focus: ['Nhận diện vấn đề trong cách học', 'Kết nối kiến thức với cách dùng tiếng Anh', 'Hiểu ý nghĩa của cấu trúc trước khi vận dụng'],
    methods: [
      ['Từ kết nối', '#connect-vocabulary'],
      ['Tám yếu tố ngữ pháp', '#essence'],
      ['Phát triển ý', '#expand'],
    ],
  },
  {
    id: 'riley',
    hidden: true,
    name: 'Thầy Grant J. Riley',
    display: 'Riley',
    portrait: riley,
    title: 'Đồng hành luyện IELTS Speaking',
    summary: 'Thầy Riley tham gia giảng dạy cùng thầy Phúc, giúp người học nhận ra điểm cần cải thiện trong bài nói.',
    focus: ['Nhận diện điểm mạnh và chỗ cần cải thiện', 'Phát triển câu trả lời rõ ràng, tự nhiên hơn', 'Thực hành nói và luyện phản xạ'],
  },
]

export default function Teachers() {
  return <section id="teachers" className="teacher-overview" aria-labelledby="teacher-overview-title">
    <div className="wrap teacher-overview-inner">
      <h2 id="teacher-overview-title">Gặp gỡ thầy Nguyễn Hữu Phúc</h2>
      <div className="teacher-profiles">
        {profiles.filter(profile => !profile.hidden).map(profile => <article key={profile.id} id={'teacher-profile-' + profile.id} className={'teacher-profile teacher-profile-' + profile.id}>
          <div className="teacher-profile-visual">
            <div className="teacher-profile-word" aria-hidden="true"><small>THẦY</small><span>{profile.display}</span></div>
            <img src={profile.portrait} alt={profile.name} loading="lazy" decoding="async" />
          </div>
          <div className="teacher-profile-copy">
            <h3>{profile.title}</h3>
            <p>{profile.summary}</p>
            {profile.methods && <ul className="teacher-profile-methods" aria-label="Các bài thử do thầy Phúc xây dựng">
              {profile.methods.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
            </ul>}
            <details>
              <summary>Xem thêm về thầy {profile.display}</summary>
              <ul>{profile.focus.map(item => <li key={item}>{item}</li>)}</ul>
            </details>
          </div>
        </article>)}
      </div>
      <a className="button teacher-profile-cta" href="#consultation">Đăng ký tư vấn</a>
    </div>
  </section>
}
