import QuyStory, { type StudentJourney } from './QuyStory'

const stories = [
  {
    name: 'Bùi Gia Tiến',
    school: 'Đại học Ngoại thương',
    focus: 'Hổng nền tảng',
    score: '7.5',
    photo: '/student-stories/bui-gia-tien.webp',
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
    title: 'ở tuổi 13 Quý đã làm gì?',
    titleAccent: 'IELTS 9.0 Nghe - IELTS 9.0 Đọc',
    // intro: 'Quý đạt 9.0 nghe - đọc như thế nào?',
    steps: [
      'Quý từng bế tắc với IELTS.',
      'Áp dụng Push, tập trung xử lý điểm yếu, luyện lại và nâng dần mục tiêu.',
      'Quý xuất sắc đạt IELTS 8.0 Overall, với điểm tuyệt đối 9.0 Listening và 9.0 Reading.',
    ],
    method: {
      href: '#push', name: 'PUSH', subtitle: 'Định hình tư duy thông qua việc học ép',
      question: 'Bạn có biết vì sao cứ học được 1 giai đoạn là bạn không thể tăng được khả năng nghe, đọc của mình dậm chân tại chỗ mãi mà không tiến bộ',
      explanation: 'Vậy tôi bắt bệnh cho bạn nhé, có phải bạn thường xuyên chỉ làm bài nghe/đọc 1 đến 2 lần rồi kiểm tra đáp án cùng lắm thì được người hỗ trợ giải thích câu này đúng sai tại sao và chuyện gì xảy ra tiếp mà sao bạn vẫn sai như vậy, cứ như vậy khả năng của bạn rất khó để phát triển dù tốn rất nhiều thời gian và công sức luyện tập. Luyện tập phải có phương pháp đúng của luyện tập và chìa khóa của việc luyện tập đúng chính là PUSH. Mỗi 1 người học cần phải có "chỉ số" ép theo kĩ năng nghe và đọc chuyên biệt. Giáo viên dựa vào thông số và kết quả của học sinh sẽ phải tạo ra 1 lộ trình mà ở đó học viên cần được theo dõi trong chính mỗi lần luyện tập. Rất tiếc điều này là không thể, vì quỹ thời gian thầy cô không thể trải đều cho mỗi học viên. Tuy nhiên với đội ngũ kĩ thuật, Thầy Phúc đã tìm ra được lối thoát cho bài toán khó nhất này bằng hệ thống LMS - web app, học viên được đo lường và gợi ý qua mỗi lần sai đúng theo phương pháp PUSH chuẩn khoa học và không giới hạn thời gian, điều mà con người không thể làm được. Nhiều học sinh đã tăng ngay 1 band điểm sau đúng 1 tuần thực hành với phương pháp PUSH và hệ thống của chuyên gia Nguyễn Hữu Phúc.',
      invitation: 'Quý đã chinh phục phần Nghe và Đọc. Còn bạn, thử Push ngay nhé!',
    },
    imagePrefix: 'quy-push',
  },
  'Sợ mắc lỗi': {
    title: 'Yếu nghe có chạm được IELTS 7.5?',
    steps: [
      'Nghe mãi vẫn không hiểu vì không bắt được key.',
      'Khi áp dụng System 1 phút, thay đổi từ nghe từng từ sang dự đoán thông tin.',
      'Vượt rào cản nghe hiểu chinh phục IELTS 7.5, đặc biệt là Listening IELTS 8.5',
    ],
    method: {
      href: '#system', name: 'SYSTEM', subtitle: 'Nghe hệ thống',
      question: 'Bạn có biết, nếu có tư duy hệ thống sẽ giúp bạn hiểu tới 60-70% nội dung bài nghe và có thể đoán được đúng tới 30% câu đúng chỉ dựa trên dữ liệu đã cho in trên giấy hoặc hiện trên màn hình',
      explanation: 'Vậy làm sao để có được tư duy hệ thống này. Trong suốt thời gian học thầy cô sẽ hướng dẫn cách tạo tư duy hệ thống cho tất cả các kĩ năng để có thể hiểu, đoán ý cho bài nghe đọc, nói viết có hệ thống dàn bài tránh việc nói viết lủng củng thiếu logic.',
      invitation: 'Minh đã vượt qua trở ngại khi nghe. Đến lượt bạn thử System!',
    },
    solutionImage: 'system-1-phut.webp',
  },
  'Dễ nản khi luyện': {
    title: 'Từ học trước quên sau đến 50 từ mới mỗi ngày - Minh Quân đã làm gì?',
    steps: [
      'Từng học mãi vẫn quên, thiếu phương pháp ghi nhớ hệ thống.',
      'Áp dụng Connect xâu chuỗi thành câu chuyện thuộc 50 từ mới 1 ngày.',
      'Vốn từ vựng tăng vọt Quân tự tin đạt IELTS 7.5.',
    ],
    method: {
      href: '#connect-vocabulary', name: 'CONNECT', subtitle: 'Liên kết từ - Học qua nhiều cách mà vẫn không thể thuộc được từ',
      experience: { name: 'Từ kết nối', href: 'https://trainghiem.ppsvietnam.edu.vn/m1' },
      question: 'Học được 50 từ 1 ngày là cam kết của nguyên tắc này',
      explanation: 'Dựa trên những nghiên cứu khoa học của các tiến sĩ: Gordon H. Bower, Michael C. Clark, Jeffrey D. Karpicke; thầy Nguyễn Hữu Phúc đã phát triển một phương pháp học từ toàn diện qua 15 bước thực hành học sinh có khả năng thuộc từ 50 từ trở lên. Những câu chuyện có ý nghĩa giúp học sinh nhớ nhanh nhớ lâu và vận dụng theo ngữ cảnh. Hãy kiểm chứng ngay phương pháp khoa học này.',
      caveat: "Lưu ý: Phương pháp toàn diện phát huy tối đa chỉ được các thầy cô dạy trên lớp qua 15 bước, trải nghiệm dưới đây là bước thứ 10 do kĩ thuật hiện nay chưa đáp ứng được đầy đủ.",
      invitation: 'Minh Quân đã tìm được cách nhớ từ lâu hơn. Bạn cũng có thể bắt đầu với Connect!',
    },
    solutionImageLabel: 'CONNECT',
  },
  'Hổng nền tảng': {
    title: '20 giờ với Essence, Gia Tiến đã biến đổi khả năng sử dụng Tiếng Anh của mình như thế nào?',
    steps: [
      'Từng không thể dùng ngữ pháp vì không hiểu bản chất.',
      'Chỉ 20 giờ với Essence, hiểu bản chất, luyện biến đổi câu với các yếu tố ngữ pháp.',
      'Chinh phục IELTS 7.5 trong lần thi đầu tiên.',
    ],
    method: {
      href: '#essence', name: 'ESSENCE', subtitle: 'Ngữ pháp hiểu bản chất – điều cốt lõi nhất cho người Việt học Tiếng Anh hiệu quả',
      experience: { name: '8 yếu tố ngữ pháp', href: 'https://trainghiem.ppsvietnam.edu.vn/m2' },
      question: 'Thuộc hàng trăm công thức, vẫn không biết đặt câu? Không dùng được trong giao tiếp hàng ngày',
      note: 'Có thể nói ESSENCE là bí kíp cần thiết nhất dành cho người Việt, sau 12 năm học ngữ pháp phần lớn người học không thể vận dụng do không hiểu bản chất.',
      explanation: 'Bằng những nghiên cứu khoa học chuyên sâu, ESSENCE giúp bạn hiểu tận gốc ngữ pháp, làm chủ các yếu tố và biến những câu đơn giản thành câu viết có chiều sâu. Bí kíp giúp người học tăng ngay 2-3 band điểm IELTS từ trình độ sơ cấp, trung cấp lên Advanced.',
      invitation: 'Cùng thử cách chọn cấu trúc phù hợp với ý mình qua Essence nhé!',
    },
    imagePrefix: 'gia-tien-essence',
    video: {
      src: '/student-stories/gia-tien-lesson.mp4',
      poster: '/student-stories/gia-tien-lesson.webp',
      caption: 'Hãy xem thử 1 buổi Tiến học cùng thầy Phúc diễn như thế nào nhé!',
    },
  },
  'Ngại giao tiếp': {
    title: 'Nói ngắc ngứ, thiếu trôi chảy: Làm sao Minh đạt IELTS 7.5?',
    steps: [
      'Không thể nói trôi chảy, thiếu phản xạ tự nhiên.',
      'Với Articulation, luyện dùng những từ mình đã biết để giải thích những từ chưa biết.',
      'Minh đã tự tin bứt phá mốc IELTS 7.5.',
    ],
    method: {
      href: '#articulate', name: 'Articulation', subtitle: 'Nói giải thích',
      question: 'Ý có ở trong đầu nhưng không biết diễn đạt ra sao phải nghĩ một lúc thì mới ngắt ngứ nói ra được vài câu → nếu bạn còn đang như vậy không thể vượt qua band 4.0 Speaking IELTS. Vậy làm thế nào để dạt band 6.5 Speaking ILETS trở lên',
      explanation: 'Articulation là phương pháp đối trị cho học sinh từ band 0-6.5 để có thể nói Tiếng Anh một cách trôi chảy. Người học không thể nói được trôi chảy, tại sao? → Do thiếu lối diễn đạt. Vậy khi nói bạn ngay lập tức có thể nhớ lại ngay các lỗi diễn đạt mà thầy cô chỉ dạy lại trên lớp "chuyện đó là không thể" khi bạn chưa biến được lối diễn đạt thầy cô thành của mình. Articulation sẽ đi sâu, "đào bới" lại những kiến thức "bị động" mà bạn đã được học đó để bạn có thể biến thành ngôn ngữ của chính bạn. Đây chính là yếu tố trọng tâm giúp người học nói trôi chảy và tăng band điểm speaking IELTS',
      invitation: 'Minh đã tự tin nói tiếp. Bạn muốn thử cách Minh luyện với Articulation không?',
    },
    imagePrefix: 'quoc-nhat-minh-articulate',
    solutionImage: 'quoc-nhat-minh-articulate-solution.webp',
  },
}

const expandJourney: StudentJourney = {
  name: 'Phạm Vũ Hải',
  school: 'Học viên PPS Việt Nam',
  photo: '/student-stories/pham-vu-hai.webp',
  score: '8.0',
  title: 'Bí ý, bí từ khi thi IELTS Speaking & Writing: Giải quyết thế nào?',
  steps: [
    'Hải từng nói được một câu rồi khựng lại vì chưa biết kể thêm gì.',
    'Áp dụng Expand, đặt câu hỏi, mở rộng và đào sâu từng ý tưởng.',
    'Chủ động phát triển nội dung khi nói và chinh phục IELTS 8.0.',
  ],
  method: {
    href: '#expand', name: 'EXPAND', subtitle: 'Phát triển ý',
    clip: { youtubeId: 'x0bPKi-8yxw', caption: 'Một lớp học tiếng Anh tại PPS Vietnam' },
    question: 'Phần lớn học sinh, chỉ trả lời được 1-2 câu khi được hỏi 1 câu hỏi, vậy ở phần 2 Speaking IELTS bạn nói gì để hết được 2 phút hay trong tương lai khi đi thuyết trình hay phỏng vấn xin việc liệu bạn có biết cách phát triển các ý của mình và truyền đạt cho họ',
    note: 'Nếu như bạn còn đang mắc "bệnh" như phần lớn người học ở Việt Nam thì bạn cần phải học ngay EXPAND. Với những hoc sinh cấp 2 lớp 8 các trường như: Cát Linh, Nguyễn Trường Tộ, Nguyễn Du ở tuổi 13-14 chỉ sau tầm 10-15 phút học sinh đã có thể phát triển kín 1 trang giấy ý toàn bộ là ý nhờ và EXPAND. Nguyên tắc rất cơ bản nhưng có tác dụng mạnh mẽ giúp người học có thể nói liên tục xuyên suốt trong thời gian 5-7 phút. Nếu bạn đang muốn mình có những bài nói dài, có thể học thì bạn cần xin ngay tài liệu này. Hãy nhìn clip xem những em học sinh ở tuổi 13-14 đã làm gì trong 15 phút.',
    explanation: 'Expand giúp bạn khai mở tư duy, phát triển từ một ý đơn giản thành mạch nội dung phong phú, không phụ thuộc vào bài mẫu.',
    invitation: 'Hải đã biết cách phát triển ý khi nói. Cùng thử Expand như Hải nhé!',
  },
  imagePrefix: 'pham-vu-hai-expand',
  video: {
    src: '/student-stories/pham-vu-hai-feedback.mp4',
    poster: '/student-stories/pham-vu-hai-feedback.webp',
    caption: 'Cùng nghe Hải chia sẻ về quá trình học của mình nhé!',
  },
}

const storyOrder = ['#essence', '#connect-vocabulary', '#system', '#articulate', '#push', '#expand']
const orderedJourneys = [...stories.map(story => ({ ...story, ...journeys[story.focus] })), expandJourney]
  .sort((a, b) => storyOrder.indexOf(a.method.href) - storyOrder.indexOf(b.method.href))

export default function StudentStories() {
  return <div className="student-stories-band">
    <section id="stories" className="wrap section-pad student-stories" aria-labelledby="student-stories-title">
      <header className="student-stories-heading">
        <h2 id="student-stories-title">Liều thuốc <em>ESCAPE</em> sử dụng ra sao? </h2>
        {/* <p className="student-stories-intro">Cùng xem các nguyên tắc đã giúp chữa từng điểm yếu IELTS và thay đổi cách học như thế nào nhé.</p>
        <p className="student-stories-mobile-intro">Cùng xem các nguyên tắc đã giúp chữa từng điểm yếu IELTS và thay đổi cách học như thế nào nhé.</p> */}
      </header>

      <div id="student-story-panel" className="student-story-list">
        {orderedJourneys.map((journey, index) => (
          <QuyStory key={journey.name} id={`student-story-${index + 1}`} journey={journey} />
        ))}
      </div>
    </section>
  </div>
}
