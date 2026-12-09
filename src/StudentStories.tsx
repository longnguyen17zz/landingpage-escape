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
      'Quý từng không thể học và đau đầu với IELTS.',
      'Em tìm đến nghe ép đọc ép (Push) như 1 phương thuốc quý.',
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
      'Nhật Minh từng gặp khó khăn khi nghe tiếng Anh.',
      'Khi áp dụng System, Minh như nắm được chìa khóa bài nghe.',
      'Nhật Minh đạt IELTS 7.5.',
    ],
    method: {
      href: '#system', name: 'System', subtitle: 'Nghe kết nối',
      question: 'Biết từ vựng nhưng người bản xứ nói vẫn không hiểu?',
      explanation: 'System giúp bạn dự đoán, kết nối và nắm bắt mạch nội dung, không còn dễ dàng mất phương hướng chỉ vì bỏ lỡ một vài từ.',
      invitation: 'Minh đã vượt qua trở ngại khi nghe. Đến lượt bạn thử System!',
    },
    solutionImage: 'system-1-phut.webp',
  },
  'Dễ nản khi luyện': {
    title: 'Từ mới chóng quên, Quân đã làm gì?',
    steps: [
      'Quân từng học trước quên sau, thiếu phương pháp ghi nhớ hệ thống.',
      'Áp dụng Connect Quân dễ dàng học thuộc 50 từ mới 1 ngày.',
      'Vốn từ vựng tăng vọt Quân tự tin đạt IELTS 7.5.',
    ],
    method: {
      href: '#connect-vocabulary', name: 'Connect', subtitle: 'Từ kết nối',
      experience: { name: 'Từ kết nối', href: 'https://trainghiem.ppsvietnam.edu.vn/m1' },
      question: 'Vừa học từ mới, quay đi đã quên?',
      explanation: 'Từ kết nối giúp bạn xâu chuỗi từ rời thành một câu chuyện để một từ gợi nhớ những từ còn lại.',
      invitation: 'Minh Quân đã tìm được cách nhớ từ lâu hơn. Bạn cũng có thể bắt đầu với Connect!',
    },
    solutionImageLabel: 'CONNECT',
  },
  'Hổng nền tảng': {
    title: 'Ngọc Anh đạt IELTS 7.0 do đâu?',
    steps: [
      'Ngọc Anh từng không thể dùng ngữ pháp vì không hiểu bản chất.',
      'Chỉ 20 giờ với Essence, Ngọc Anh đã nắm vững tư duy cốt lõi.',
      'Và Ngọc Anh đạt IELTS 7.0 trong lần thi đầu tiên.',
    ],
    method: {
      href: '#essence', name: 'Essence', subtitle: 'Ngữ pháp hiểu bản chất',
      experience: { name: '8 yếu tố ngữ pháp', href: 'https://trainghiem.ppsvietnam.edu.vn/m2' },
      question: 'Thuộc công thức nhưng đến lúc đặt câu vẫn lúng túng?',
      explanation: 'Essence giúp bạn hiểu mỗi cấu trúc dùng để diễn đạt điều gì. Khi đặt hai cách nói vào cùng một tình huống, bạn thấy nghĩa thay đổi ra sao và chọn được câu phù hợp với ý mình.',
      invitation: 'Ngọc Anh đã thành công. Còn bạn, thử Essence ngay nhé!',
    },
    imagePrefix: 'ngoc-anh-essence',
    solutionImage: 'ngoc-anh-essence-20-gio.webp',
  },
  'Ngại giao tiếp': {
    title: 'Nói ngắc ngứ, thiếu trôi chảy: Làm sao Minh đạt IELTS 7.5?',
    steps: [
      'Nhật Minh từng không thể nói trôi chảy, thiếu phản xạ tự nhiên.',
      'Với Articulate, Minh luyện dùng những từ mình đã biết để giải thích và nói tiếp khi quên từ.',
      'Minh đã tự tin bứt phá mốc IELTS 7.5.',
    ],
    method: {
      href: '#articulate', name: 'Articulate', subtitle: 'Nói giải thích',
      question: 'Quên một từ giữa câu, làm sao để nói tiếp?',
      explanation: 'Articulate tập cho bạn diễn đạt bằng vốn tiếng Anh sẵn có. Bạn có thể mô tả công dụng, hình dáng hoặc cách dùng để người nghe hiểu ý mình.',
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
    'Với Expand, Dũng tập đặt câu hỏi quanh ý ban đầu rồi đào sâu một chi tiết để nối tiếp đoạn nói.',
    'Anh Dũng đạt IELTS 7.0.',
  ],
  method: {
    href: '#expand', name: 'Expand', subtitle: 'Phát triển ý',
    question: 'Nói hoặc viết được một câu rồi hết ý?',
    explanation: 'Expand giúp bạn mở ý theo hai hướng. Hướng dọc đặt nhiều câu hỏi quanh cùng một ý. Hướng ngang chọn một chi tiết rồi hỏi sâu để nối các ý thành đoạn.',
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
        <h2 id="student-stories-title">Liều thuốc <em>ESCAPE</em> có như lời đồn? </h2>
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
