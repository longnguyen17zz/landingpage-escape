import { useState } from 'react'
import QuyStory, { type StudentJourney } from './QuyStory'

const stories = [
  {
    name: "Nguyễn Trọng Quý",
    shortName: 'Quý',
    focus: 'Bí ý khi viết',
    school: "Trường THCS Nguyễn Du",
    score: "8.0",
    photo: "/student-stories/testimonial-1.webp",
  },
  {
    name: 'Phạm Ngọc Anh',
    focus: 'Hổng nền tảng',
    school: 'Đại học Kinh tế Quốc dân',
    score: '7.0',
    photo: '/student-stories/testimonial-4.webp',
  },
  {
    name: "Nguyễn Anh Nhật Minh",
    focus: 'Sợ mắc lỗi',
    school: "Trường THCS Nguyễn Du",
    score: "7.5",
    photo: "/student-stories/testimonial-2.webp",
  },
  {
    name: 'Đỗ Minh Quân',
    focus: 'Dễ nản khi luyện',
    school: 'Học viện Tài chính',
    score: '7.5',
    photo: '/student-stories/testimonial-3.webp',
  },
  {
    name: 'Nguyễn Quốc Nhật Minh',
    focus: 'Ngại giao tiếp',
    school: 'Đại học Bách Khoa',
    score: '7.5',
    photo: '/student-stories/testimonial-5.webp',
  },
]

const journeys: Record<string, Omit<StudentJourney, 'name' | 'school' | 'photo' | 'score'>> = {
  'Bí ý khi viết': {
    title: 'ở tuổi 13',
    titleAccent: 'IELTS 8.0',
    intro: 'Quý đạt 9.0 cả Listening và Reading. Bạn có thể luyện hai kỹ năng này với Push như thế nào?',
    steps: [
      'Khi tự luyện Nghe hoặc Đọc, bạn có thể làm lại nhiều lần mà vẫn vướng ở cùng một đoạn.',
      'Push đặt một mức cần đạt. Nếu chưa tới mốc, hãy tập trung luyện lại phần còn vướng và xin gợi ý khi kết quả ngừng cải thiện.',
      'Năm 13 tuổi, Quý đạt IELTS 8.0 Overall, với 9.0 Listening và 9.0 Reading.',
      'Thử bài nghe mô phỏng. Khi điểm dừng ở 60% so với mục tiêu 70%, bạn sẽ nghe lại hay xin gợi ý?',
    ],
    method: { href: '#push', name: 'Push' },
    imagePrefix: 'quy-push',
  },
  'Sợ mắc lỗi': {
    title: 'Nâng band IELTS 7.5 không khó?',
    steps: [
      'Nhật Minh từng nghe được cả câu nhưng chả hiểu nội dung nói gì.',
      'Tình cờ thầy Phúc ghé qua mang phương thuốc ESCAPE thay đổi cuộc đời cậu.',
      'Minh chia sẻ mình đã vận dụng nguyên tắc System và đạt IELTS 7.5',
      'System không hề khó, hãy trải nghiệm và hưởng thụ thành quả.',
    ],
    method: { href: '#system', name: 'System' },
  },
  'Dễ nản khi luyện': {
    title: 'IELTS 7.5 chỉ là con số',
    steps: [
      'Minh Quân từng gặp trường hợp từ hôm nay học rồi hôm sau lại quên.',
      'Trong hành trình tìm cách Quân đã gặp ESCAPE, nguyên tắc Connect là điều cậu cần.',
      'Nhờ Connect mà từ Quân ghi nhớ nhanh và hằn sau trong não bộ.',
      'Nếu bạn cũng giống Quân đừng bỏ lỡ Connect trong ESCAPE, trải nghiệm ngay nhé!',
    ],
    method: { href: '#connect-vocabulary', name: 'Connect' },
  },
  'Hổng nền tảng': {
    title: 'Từ vướng ngữ pháp đến IELTS 7.0',
    steps: [
      'Ngọc Anh từng không thể hệ thống được ngữ pháp.',
      'Qua lần cơ duyên đã biết đến viên thuốc thần kỳ ESCAPE.',
      'Và nhờ chuẩn trị áp dụng Essence Ngọc Anh đã đạt IELTS 7.0',
      'Để biết Ngọc Anh đã làm gì, hãy cùng tìm đến ESCAPE nhé!',
    ],
    method: { href: '#essence', name: 'Essence' },
    imagePrefix: 'ngoc-anh-essence',
  },
  'Ngại giao tiếp': {
    title: 'Từ nói ngắt ngứ đến IELTS 7.5',
    steps: [
      'Nhật Minh đã từng nói ngắt ngứ không thể trôi chảy.',
      'Cậu đã từng rất tự ti cho đến 1 ngày Articulate nguyên tắc trong ESCAPE đã giải quyết vấn đề đó',
      'Minh đạt IELTS 7.5 khi luyện nó hàng ngày 1 cách hệ thống, chữa dứt điểm.',
      'Bây giờ cậu nói trôi chảy và muốn truyền cảm hứng đến mọi người, thử ngay nhé!',
    ],
    method: { href: '#articulate', name: 'Articulate' },
    imagePrefix: 'quoc-nhat-minh-articulate',
  },
}

const expandJourney: StudentJourney = {
  name: 'Học viên ẩn danh',
  shortName: 'học viên ẩn danh',
  school: 'Tình huống minh họa',
  title: 'Nói được một câu rồi hết ý?',
  steps: [
    'Mở đầu được một câu về kỳ nghỉ, rồi khựng vì chưa biết kể gì tiếp.',
    'Với Expand, thử hỏi thêm về nơi đã đi, người đi cùng và điều đáng nhớ.',
    'Nối các chi tiết theo trình tự để phát triển câu mở đầu thành một đoạn kể.',
    'Mở sơ đồ Expand và thử phát triển câu chuyện bằng các nhánh gợi ý.',
  ],
  method: { href: '#expand', name: 'Expand' },
}

const orderedJourneys = [...stories.map(story => ({ ...story, ...journeys[story.focus] })), expandJourney]

export default function StudentStories() {
  const [selected, setSelected] = useState(0)

  function nextStory() {
    setSelected(current => (current + 1) % orderedJourneys.length)
    requestAnimationFrame(() => {
      const active = document.querySelector<HTMLButtonElement>('#stories .student-journey button[aria-pressed="true"]')
      active?.focus({ preventScroll: true })
      active?.scrollIntoView({ block: 'center', inline: 'nearest' })
    })
  }

  return <div className="student-stories-band">
    <section id="stories" className="wrap section-pad student-stories" aria-labelledby="student-stories-title">
      <header className="student-stories-heading">
        <h2 id="student-stories-title">Từ loay hoay đến <em>biết cách học</em></h2>
        <ul className="student-pain-list">
          <li>Đọc đề Writing mà chưa biết bắt đầu từ đâu.</li>
          <li>Hiểu bài nhưng ngại lên tiếng vì sợ nói sai.</li>
          <li>Luyện đều mà điểm IELTS vẫn chững lại.</li>
        </ul>
        <p className="student-stories-intro">Cùng xem sơ qua xem bạn có gặp vướng mắc như những học viên đã từng tới PPS và cách họ thay đổi cách học nhé.</p>
        <p className="student-stories-mobile-intro">Cùng xem những câu chuyện của những học viên xuất sắc khi áp dụng ESCAPE nhé.</p>
      </header>

      <ol className="student-journey student-journey-with-feature" aria-label="Chọn câu chuyện học viên">
        {orderedJourneys.map(({ name, shortName }, index) => (
          <li key={name}>
            <button type="button" aria-pressed={selected === index} aria-controls="student-story-panel" onClick={() => setSelected(index)}>
              Chuyện của {shortName ?? name.slice(name.indexOf(' ') + 1)}
            </button>
          </li>
        ))}
      </ol>

      <div id="student-story-panel" aria-live="polite">
        <QuyStory key={orderedJourneys[selected].name} journey={orderedJourneys[selected]} />
      </div>
    </section>
    <div className="student-story-actions">
      <a className="button campaign-primary" href="#consultation">Đăng ký tư vấn</a>
      <button type="button" className="quy-next-story" onClick={nextStory}>Câu chuyện khác <span aria-hidden="true">→</span></button>
    </div>
  </div>
}
