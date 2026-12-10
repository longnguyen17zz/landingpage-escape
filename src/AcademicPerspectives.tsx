import aatmanPhoto from './assets/aatman-pandya.webp'
import aleshaPhoto from './assets/alesha-bredell.webp'
import tamPhoto from './assets/tong-hung-tam.webp'
import './academic-perspectives.css'

interface Perspective {
  angle: string
  name: string
  headline: string
  photo?: string
  /** Chỉ điền lời chia sẻ mà chính chuyên gia đã duyệt và đồng ý cho đăng. */
  shares?: string[]
}

// Bản nháp để gửi chuyên gia duyệt, KHÔNG phải lời họ đã nói.
// Chỉ hiện khi chạy `npm run dev`, không có trong bản build đưa lên web.
const drafts: Record<string, string[]> = import.meta.env.DEV ? {
  'Góc nhìn quốc tế': [
    'Thầy Phúc không dừng ở việc truyền đạt công thức mà giúp người học hiểu vì sao mình dùng ngôn ngữ như vậy.',
    'Cách thầy đặt người học vào tình huống cụ thể khiến việc học tiếng Anh gần với giao tiếp thật hơn.',
    'ESCAPE cho thấy một hướng đi rõ ràng, dễ hiểu đối với người từng thấy tiếng Anh khó tiếp cận.',
  ],
  'Góc nhìn học thuật': [
    'Điểm tôi đánh giá cao ở thầy Phúc là tư duy xây dựng phương pháp có hệ thống.',
    'Sáu nguyên tắc ESCAPE gắn với những khó khăn cụ thể, nên người học biết mình đang cải thiện điều gì.',
    'Phương pháp khuyến khích người học chủ động xử lý kiến thức thay vì chỉ ghi nhớ.',
  ],
  'Góc nhìn giáo dục': [
    'Thầy Phúc quan tâm đến việc người học vận dụng được gì sau mỗi buổi học.',
    'Các hoạt động trong ESCAPE có thể đưa vào lớp học và điều chỉnh theo trình độ.',
    'Cách hướng dẫn từng bước giúp người học tự tin thử, sai và sửa.',
  ],
} : {}
const perspectives: Perspective[] = [
  { angle: 'Góc nhìn quốc tế', name: 'TS. Alesha Bredell', headline: 'Tư duy giảng dạy khác biệt', photo: aleshaPhoto },
  { angle: 'Góc nhìn học thuật', name: 'ThS. Aatman Pandya', headline: 'Nền tảng tư duy và phương pháp', photo: aatmanPhoto },
  { angle: 'Góc nhìn giáo dục', name: 'TS. Tống Hưng Tâm', headline: 'Giá trị ứng dụng trong giảng dạy', photo: tamPhoto },
]

export default function AcademicPerspectives() {
  return <section id="academic-perspectives" className="academic-perspectives" aria-labelledby="academic-perspectives-title">
    <div className="wrap">
      <header className="academic-heading">
        <p className="academic-eyebrow" lang="en">Academic perspectives</p>
        <h2 id="academic-perspectives-title">Giới học thuật nói gì về <em>cha đẻ của ESCAPE?</em></h2>
        <p>Lắng nghe góc nhìn từ các chuyên gia về tư duy giáo dục và phương pháp giảng dạy của thầy Nguyễn Hữu Phúc.</p>
      </header>
      <ul className="academic-grid">
        {perspectives.map(({ angle, name, headline, photo, shares }) => {
          const items = shares ?? drafts[angle]
          return <li key={name} className="academic-card">
          <div className="academic-photo">
            {photo
              ? <img src={photo} alt={name} width={480} height={480} loading="lazy" decoding="async" />
              : <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                  <circle cx="12" cy="7.5" r="4" /><path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
                </svg>
                <span>Ảnh chuyên gia</span>
              </>}
          </div>
          <div className="academic-body">
            <p className="academic-angle">{angle}</p>
            <h3>{name}</h3>
            <blockquote>
              <p className="academic-headline">{headline}</p>
              {items && <>
                <ul className="academic-shares">
                  {items.map(item => <li key={item}>{item}</li>)}
                </ul>
              </>}
            </blockquote>
          </div>
        </li>
        })}
      </ul>
    </div>
  </section>
}
