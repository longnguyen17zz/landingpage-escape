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
    title: 'Nghe - đọc ở tuổi 13 Quý đã làm gì?',
    titleAccent: 'IELTS 9.0',
    // intro: 'Quý đạt 9.0 nghe - đọc như thế nào?',
    steps: [
      'Quý bế tắc với IELTS.',
      'Áp dụng Push, tập trung xử lý điểm yếu, luyện lại và nâng dần mục tiêu.',
      'Quý xuất sắc đạt IELTS 8.0 Overall, với điểm tuyệt đối 9.0 Listening và 9.0 Reading.',
    ],
    method: {
      href: '#push', name: 'Push', subtitle: 'Nghe ép, đọc ép',
      question: 'Làm lại bài Nghe hoặc Đọc mà vẫn sai ở cùng một đoạn?',
      explanation: 'Push đặt mức đạt phù hợp với bạn. Mỗi lượt làm lại tập trung vào đoạn còn vướng. Nếu vẫn mắc lỗi ở chỗ cũ, bạn có thể xin gợi ý đúng đoạn đó.',
      invitation: 'Quý đã chinh phục phần Nghe và Đọc. Còn bạn, thử Push ngay nhé!',
    },
    imagePrefix: 'quy-push',
  },
  'Sợ mắc lỗi': {
    title: 'Yếu nghe có chạm được IELTS 7.5?',
    steps: [
      'Nghe mãi vẫn không hiểu vì không bắt được key.',
      'Khi áp dụng System 1 phút, thay đổi từ nghe từng từ sang dự đoán thông tin.',
      'Vượt rào cản nghe hiểu chinh phục IELTS 7.5.',
    ],
    method: {
      href: '#system', name: 'System', subtitle: 'Nghe kết nối',
      question: 'Biết từ vựng, đọc thì hiểu, tại sao nghe thì không?',
      explanation: 'System giúp bạn dự đoán, kết nối và nắm bắt mạch nội dung, không còn dễ dàng mất phương hướng chỉ vì bỏ lỡ một vài từ.',
      invitation: 'Minh đã vượt qua trở ngại khi nghe. Đến lượt bạn thử System!',
    },
    solutionImage: 'system-1-phut.webp',
  },
  'Dễ nản khi luyện': {
    title: 'Từ học trước quên sau đến 50 từ mới mỗi ngày - Minh Quân đã làm gì?',
    steps: [
      'Học mãi vẫn quên, thiếu phương pháp ghi nhớ hệ thống.',
      'Áp dụng Connect xâu chuỗi thành câu chuyện thuộc 50 từ mới 1 ngày.',
      'Vốn từ vựng tăng vọt Quân tự tin đạt IELTS 7.5.',
    ],
    method: {
      href: '#connect-vocabulary', name: 'Connect', subtitle: 'Từ kết nối',
      experience: { name: 'Từ kết nối', href: 'https://trainghiem.ppsvietnam.edu.vn/m1' },
      question: 'Học hàng trăm từ vựng, đến lúc cần lại chẳng nhớ?',
      explanation: 'Connect biến những từ vựng rời rạc thành câu chuyện có ý nghĩa, giúp bạn ghi nhớ sâu, nhớ lâu và chủ động vận dụng.',
      invitation: 'Minh Quân đã tìm được cách nhớ từ lâu hơn. Bạn cũng có thể bắt đầu với Connect!',
    },
    solutionImageLabel: 'CONNECT',
  },
  'Hổng nền tảng': {
    title: '20 giờ với Essence, Ngọc Anh đã thay đổi cách học như thế nào?',
    steps: [
      'Không thể dùng ngữ pháp vì không hiểu bản chất.',
      'Chỉ 20 giờ với Essence, hiểu bản chất, luyện biến đổi câu với 8 yếu tố ngữ pháp.',
      'Chinh phục IELTS 7.0 trong lần thi đầu tiên.',
    ],
    method: {
      href: '#essence', name: 'Essence', subtitle: 'Ngữ pháp hiểu bản chất',
      experience: { name: '8 yếu tố ngữ pháp', href: 'https://trainghiem.ppsvietnam.edu.vn/m2' },
      question: 'Thuộc hàng trăm công thức, vẫn không biết đặt câu?',
      explanation: 'Essence giúp bạn hiểu tận gốc ngữ pháp, làm chủ 8 yếu tố và biến những câu đơn giản thành câu viết có chiều sâu.',
      invitation: 'Ngọc Anh đã thay đổi cách. Còn bạn, thử Essence ngay nhé!',
    },
    imagePrefix: 'ngoc-anh-essence',
    solutionImage: 'ngoc-anh-essence-20-gio.webp',
  },
  'Ngại giao tiếp': {
    title: 'Nói ngắc ngứ, thiếu trôi chảy: Làm sao Minh đạt IELTS 7.5?',
    steps: [
      'Không thể nói trôi chảy, thiếu phản xạ tự nhiên.',
      'Với Articulate, luyện dùng những từ mình đã biết để giải thích những từ chưa biết.',
      'Minh đã tự tin bứt phá mốc IELTS 7.5.',
    ],
    method: {
      href: '#articulate', name: 'Articulate', subtitle: 'Nói giải thích',
      question: 'Chỉ quên một từ, cả câu nói bỗng mắc kẹt?',
      explanation: 'Articulate giúp bạn tận dụng vốn từ hiện có, diễn đạt linh hoạt, phá bỏ rào cản bí từ và duy trì mạch nói tự nhiên.',
      invitation: 'Minh đã tự tin nói tiếp. Bạn muốn thử cách Minh luyện với Articulate không?',
    },
    imagePrefix: 'quoc-nhat-minh-articulate',
    solutionImage: 'quoc-nhat-minh-articulate-solution.webp',
  },
}

const expandJourney: StudentJourney = {
  name: 'Nguyễn Anh Dũng',
  school: 'Trường THCS Nguyễn Du',
  photo: '/student-stories/nguyen-anh-dung.png',
  score: '7.0',
  title: 'Bí ý, bí từ khi thi IELTS Speaking & Writing: Giải quyết thế nào?',
  steps: [
    'Dũng từng nói được một câu rồi khựng lại vì chưa biết kể thêm gì.',
    'Áp dụng Expand, đặt câu hỏi, mở rộng và đào sâu từng ý tưởng.',
    'Chủ động phát triển nội dung khi nói và chinh phục IELTS 7.0.',
  ],
  method: {
    href: '#expand', name: 'Expand', subtitle: 'Phát triển ý',
    question: 'Nói được vài câu đã bí ý? Viết mãi không thành đoạn?',
    explanation: 'Expand giúp bạn khai mở tư duy, phát triển từ một ý đơn giản thành mạch nội dung phong phú, không phụ thuộc vào bài mẫu.',
    invitation: 'Anh Dũng đã biết cách phát triển ý khi nói. Cùng thử Expand như Dũng nhé!',
  },
  imagePrefix: 'expand-blue-shirt',
}

const storyOrder = ['Essence', 'Connect', 'System', 'Articulate', 'Push', 'Expand']
const orderedJourneys = [...stories.map(story => ({ ...story, ...journeys[story.focus] })), expandJourney]
  .sort((a, b) => storyOrder.indexOf(a.method.name) - storyOrder.indexOf(b.method.name))

export default function StudentStories() {
  return <div className="student-stories-band">
    <section id="stories" className="wrap section-pad student-stories" aria-labelledby="student-stories-title">
      <header className="student-stories-heading">
        <h2 id="student-stories-title">Liều thuốc <em>ESCAPE</em> sử dụng ra sao? </h2>
        <p className="student-stories-intro">Cùng xem các nguyên tắc đã giúp chữa từng điểm yếu IELTS và thay đổi cách học như thế nào nhé.</p>
        <p className="student-stories-mobile-intro">Cùng xem các nguyên tắc đã giúp chữa từng điểm yếu IELTS và thay đổi cách học như thế nào nhé.</p>
      </header>

      <div id="student-story-panel" className="student-story-list">
        {orderedJourneys.map((journey, index) => (
          <QuyStory key={journey.name} id={`student-story-${index + 1}`} journey={journey} />
        ))}
      </div>
    </section>
  </div>
}
