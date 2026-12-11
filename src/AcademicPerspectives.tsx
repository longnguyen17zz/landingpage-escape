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

// TODO: câu chữ mới (nói về ESCAPE) cần chuyên gia duyệt lại trước khi đăng.
const perspectives: Perspective[] = [
  {
    angle: 'Góc nhìn quốc tế', name: 'Tiến Sĩ. Alesha Bredell', headline: 'Cách tiếp cận khác biệt', photo: aleshaPhoto,
    shares: [
      'ESCAPE không dừng ở công thức mà giúp người học hiểu vì sao mình dùng ngôn ngữ như vậy.',
      'Việc đặt người học vào tình huống cụ thể khiến cách học của ESCAPE gần với giao tiếp thật hơn.',
      'ESCAPE cho thấy một hướng đi rõ ràng, dễ hiểu đối với người từng thấy tiếng Anh khó tiếp cận.',
    ],
  },
  {
    angle: 'Góc nhìn học thuật', name: 'Thạc Sĩ. Aatman Pandya', headline: 'Nền tảng tư duy và phương pháp', photo: aatmanPhoto,
    shares: [
      'Điểm tôi đánh giá cao ở ESCAPE là cách phương pháp được xây dựng có hệ thống.',
      'Sáu nguyên tắc ESCAPE gắn với những khó khăn cụ thể, nên người học biết mình đang cải thiện điều gì.',
      'Phương pháp khuyến khích người học chủ động xử lý kiến thức thay vì chỉ ghi nhớ.',
    ],
  },
  {
    angle: 'Góc nhìn giáo dục', name: 'Tiến Sĩ. Tống Hưng Tâm', headline: 'Giá trị ứng dụng trong giảng dạy', photo: tamPhoto,
    shares: [
      'ESCAPE chú trọng việc người học vận dụng được gì sau mỗi buổi học.',
      'Các hoạt động trong ESCAPE có thể đưa vào lớp học và điều chỉnh theo trình độ.',
      'Lộ trình từng bước của ESCAPE giúp người học tự tin thử, sai và sửa.',
    ],
  },
]

export default function AcademicPerspectives() {
  return <section id="academic-perspectives" className="academic-perspectives" aria-labelledby="academic-perspectives-title">
    <div className="wrap">
      <header className="academic-heading">
        <p className="academic-eyebrow" lang="en">Academic perspectives</p>
        <h2 id="academic-perspectives-title">Giới học thuật nói gì về <em>phương pháp ESCAPE?</em></h2>
        <p>Lắng nghe góc nhìn từ các chuyên gia về nền tảng, cách tiếp cận và khả năng ứng dụng của phương pháp ESCAPE.</p>
      </header>
      <ul className="academic-grid">
        {perspectives.map(({ angle, name, headline, photo, shares }) => <li key={name} className="academic-card">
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
              {shares && <ul className="academic-shares">
                {shares.map(item => <li key={item}>{item}</li>)}
              </ul>}
            </blockquote>
          </div>
        </li>)}
      </ul>
    </div>
  </section>
}
