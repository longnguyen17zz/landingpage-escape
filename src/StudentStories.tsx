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
    title: 'ở tuổi 13?',
    titleAccent: 'IELTS 8.0',
    intro: 'Quý đạt 9.0 nghe - đọc như thế nào?',
    steps: [
      'Quý từng không thể học và đau đầu với IELTS.',
      'Em tìm đến nghe ép đọc ép (Push) như 1 phương thuốc quý.',
      'Quý xuất sắc đạt IELTS 8.0 Overall, với điểm tuyệt đối 9.0 Listening và 9.0 Reading.',
    ],
    method: { href: '#push', name: 'Push', invitation: 'Quý đã luyện Nghe và Đọc ra sao? Thử cách Quý luyện với Push.' },
    imagePrefix: 'quy-push',
  },
  'Sợ mắc lỗi': {
    title: 'Yếu nghe có chạm được IELTS 7.5?',
    steps: [
      'Nhật Minh chia sẻ từng chả nghe chả được gì.',
      'System tốn 1 phút để thay đổi tư duy cũ đó.',
      'Biến điểm yếu thành vũ khí giúp Minh đạt IELTS 7.5',
    ],
    method: { href: '#system', name: 'System', invitation: 'Nhật Minh bứt phá nghe bằng cách nào? Thử ngay cách bạn ấy đổi cách nghe với System.' },
    solutionImage: 'system-1-phut.webp',
  },
  'Dễ nản khi luyện': {
    title: 'Học sao cho nhớ lâu?',
    steps: [
      'Quân từng học trước quên sau, thiếu phương pháp ghi nhớ hệ thống.',
      'Áp dụng Connect Quân dễ dàng học thuộc 50 từ mới 1 ngày.',
      'Vốn từ vựng tăng vọt Quân tự tin đạt IELTS 7.5.',
    ],
    method: { href: '#connect-vocabulary', name: 'Connect', invitation: 'Bạn cũng học trước quên sau như Quân? Thử cách Quân ghi nhớ từ với Connect.' },
    solutionImageLabel: 'CONNECT',
  },
  'Hổng nền tảng': {
    title: 'IELTS 7.0 có thực sự khó?',
    steps: [
      'Ngọc Anh từng không thể dùng ngữ pháp vì không hiểu bản chất.',
      'Chỉ 20 giờ với Essence, Ngọc Anh đã nắm vững tư duy cốt lõi.',
      'Và Ngọc Anh đạt IELTS 7.0 trong lần thi đầu tiên.',
    ],
    method: { href: '#essence', name: 'Essence', invitation: 'Ngọc Anh đã hiểu bản chất ngữ pháp bằng cách nào? Thử cách bạn ấy học với Essence.' },
    imagePrefix: 'ngoc-anh-essence',
    solutionImage: 'ngoc-anh-essence-20-gio.webp',
  },
  'Ngại giao tiếp': {
    title: 'Nói ngắc ngứ, thiếu trôi chảy: Làm sao để đạt IELTS Speaking 7.5?',
    steps: [
      'Nhật Minh từng không thể nói trôi chảy, thiếu phản xạ tự nhiên.',
      'Cậu bất ngờ khi band speaking tăng nhanh nhờ Articulate.',
      'Minh đã tự tin bứt phá mốc IELTS 7.5.',
    ],
    method: { href: '#articulate', name: 'Articulate', invitation: 'Nhật Minh chữa nói ngắc ngứ ra sao? Thử cách Minh tập nói tiếp với Articulate.' },
    imagePrefix: 'quoc-nhat-minh-articulate',
    solutionImage: 'quoc-nhat-minh-articulate-solution.webp',
  },
}

const expandJourney: StudentJourney = {
  name: 'Nguyễn Anh Dũng',
  shortName: 'Anh Dũng',
  school: 'Trường THCS Nguyễn Du',
  photo: '/student-stories/nguyen-anh-dung.png',
  score: '7.0',
  title: 'Bí ý, bí từ khi thi IELTS Speaking & Writing: Giải quyết thế nào?',
  steps: [
    'Dũng trước đây chả biết nói gì vì tư duy mở ý không có.',
    'Expand đưa cậu đến cách triển khai lập luận mạch lạc, tự nhiên.',
    'Vượt qua rào cản bí từ, đạt IELTS 7.0',
  ],
  method: { href: '#expand', name: 'Expand', invitation: 'Bạn có tò mò Dũng đã làm gì? Thử cách Dũng mở rộng một ý với Expand.' },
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
