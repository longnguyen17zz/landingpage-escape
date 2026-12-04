import QuyStory, { type StudentJourney } from './QuyStory'

const stories = [
  {
    name: 'Phạm Ngọc Anh',
    focus: 'Hổng nền tảng',
    school: 'Đại học Kinh tế Quốc dân',
    score: '7.0',
    photo: '/student-stories/testimonial-4.webp',
  },
  {
    name: "Nguyễn Trọng Quý",
    shortName: 'Quý',
    focus: 'Bí ý khi viết',
    school: "Trường THCS Nguyễn Du",
    score: "8.0",
    photo: "/student-stories/testimonial-1.webp",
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
    intro: 'Quý đạt 9.0 nghe - đọc như thế nào?',
    steps: [
      'Quý từng không thể học và đau đầu với IELTS.',
      'Em tìm đến nghe ép đọc ép (Push) như 1 phương thuốc quý.',
      'Quý đã đạt IELTS 8.0 Overall, với 9.0 Listening và 9.0 Reading vào năm 13 tuổi.',
    ],
    method: { href: '#push', name: 'Push' },
    imagePrefix: 'quy-push',
  },
  'Sợ mắc lỗi': {
    title: 'Chữa nghe nâng band IELTS 7.5 không khó?',
    steps: [
      'Nhật Minh chia sẻ chả nghe chả được gì.',
      'Với 1 phút thay đổi tư duy cùng System.',
      'Minh đã làm chủ và chấm dứt căn bệnh để đạt IELTS 7.5',
    ],
    method: { href: '#system', name: 'System' },
  },
  'Dễ nản khi luyện': {
    title: 'IELTS 7.5 bằng từ kết nối?',
    steps: [
      'Minh Quân từng từ nhưng học trước quên sau .',
      'Khi được bắt bệnh và dùng Connect để chữ trị.',
      'Quân như nhà logic học nắm giữ không gian từ mới.',
    ],
    method: { href: '#connect-vocabulary', name: 'Connect' },
  },
  'Hổng nền tảng': {
    title: 'Chuẩn trị bệnh ngữ pháp đến IELTS 7.0',
    steps: [
      'Ngọc Anh từng không thể dùng ngữ pháp vì không hiểu bản chất.',
      'Sừ dụng Essence, 20 giờ đánh bay căn bệnh tiềm ẩn.',
      'Ngọc Anh đạt IELTS 7.0.',
    ],
    method: { href: '#essence', name: 'Essence' },
    imagePrefix: 'ngoc-anh-essence',
  },
  'Ngại giao tiếp': {
    title: 'Articulate đưa Minh đến IELTS 7.5',
    steps: [
      'Nhật Minh từng không thể nói trôi chảy.',
      'Được bắt bệnh và chữa bằng Articulate Minh như lột xác.',
      'Minh đạt IELTS 7.5 chữa dứt điểm căn bệnh.',
    ],
    method: { href: '#articulate', name: 'Articulate' },
    imagePrefix: 'quoc-nhat-minh-articulate',
  },
}

const expandJourney: StudentJourney = {
  name: 'Nguyễn Anh Dũng',
  shortName: 'Anh Dũng',
  school: 'Trường THCS Nguyễn Du',
  photo: '/student-stories/nguyen-anh-dung.png',
  score: '7.0',
  title: 'Bệnh bí ý bí từ?',
  steps: [
    'Dũng trước đây chả biết nói gì vì tư duy mở ý không có.',
    'Cậu tìm ra Expand trong ESCAPE chính là liều thuốc cho căn bệnh.',
    'Và Dũng đã khỏi bệnh và đạt IELTS 7.0',
  ],
  method: { href: '#expand', name: 'Expand' },
  imagePrefix: 'expand-blue-shirt',
}

const methodOrder = ['Essence', 'System', 'Connect', 'Articulate', 'Push', 'Expand']
const orderedJourneys = [...stories.map(story => ({ ...story, ...journeys[story.focus] })), expandJourney]
  .sort((a, b) => methodOrder.indexOf(a.method.name) - methodOrder.indexOf(b.method.name))

export default function StudentStories() {
  return <div className="student-stories-band">
    <section id="stories" className="wrap section-pad student-stories" aria-labelledby="student-stories-title">
      <header className="student-stories-heading">
        <h2 id="student-stories-title">Liều thuốc <em>ESCAPE</em> có như lời đồn? </h2>
        <p className="student-stories-intro">Cùng xem sơ qua xem bạn có gặp vướng mắc như những học viên đã từng tới PPS và cách họ thay đổi cách học nhé.</p>
        <p className="student-stories-mobile-intro">Cùng xem những câu chuyện của những học viên xuất sắc khi áp dụng ESCAPE nhé.</p>
      </header>

      <div id="student-story-panel" className="student-story-list">
        {orderedJourneys.map((journey, index) => (
          <QuyStory key={journey.name} id={`student-story-${index + 1}`} journey={journey} />
        ))}
      </div>
    </section>
  </div>
}
