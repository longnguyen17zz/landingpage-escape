import './course-roadmap.css'

const courses = [
  { name: 'AE1', band: '0 – 3.0', classHours: 40, tutoringHours: 20,
    learnerProfile: 'Mất gốc hoặc đã học tiếng Anh cơ bản nhưng ít sử dụng. Phát âm chưa chuẩn, vốn từ còn ít nên khó nghe và nói.',
    learnerNeeds: 'Ôn phát âm bằng IPA, hiểu ngữ pháp trong câu đơn, học từ theo ngữ cảnh và luyện cả bốn kỹ năng.',
    focus: [
      ['Connect', 'Nối từ theo ngữ cảnh để xây vốn từ cơ bản.'],
      ['Push', 'Nghe và đọc lại đoạn ngắn theo mức đạt phù hợp.'],
    ] },
  { name: 'AE2', band: '3.0 – 4.0', classHours: 40, tutoringHours: 20,
    learnerProfile: 'Biết cơ bản và giao tiếp được trong tình huống quen thuộc nhưng thường trả lời bằng cụm từ ngắn, phản xạ còn chậm.',
    learnerNeeds: 'Nối câu đơn thành câu phức, phát triển ý thành đoạn nói hoặc đoạn viết và luyện nghe lấy ý chính.',
    focus: [
      ['System', 'Nắm ý chính trước khi nghe chi tiết.'],
      ['Connect', 'Nối từ mới với tình huống giao tiếp quen thuộc.'],
      ['Articulation', 'Dùng vốn từ sẵn có để nói tiếp khi quên từ.'],
      ['Push', 'Luyện lại đoạn nghe hoặc đọc còn vướng.'],
      ['Expand', 'Mở rộng câu trả lời ngắn thành đoạn.'],
    ] },
  { name: 'AE3', band: '4.0 – 5.0', classHours: 40, tutoringHours: 20,
    learnerProfile: 'Giao tiếp trên mức cơ bản nhưng còn diễn đạt theo lối dịch từng từ. Bài viết thiếu bố cục.',
    learnerNeeds: 'Luyện đọc lấy ý nhanh, xây dựng bố cục bài, sửa lỗi diễn đạt và luyện phản biện.',
    focus: [
      ['Essence', 'Chọn cấu trúc theo ý muốn diễn đạt.'],
      ['System', 'Theo mạch bài nghe để nhận ra ý chính.'],
      ['Connect', 'Ghi nhớ từ theo cụm có liên hệ.'],
      ['Articulation', 'Giải thích ý bằng vốn tiếng Anh đã biết.'],
      ['Push', 'Luyện lại đoạn đọc hoặc nghe hay mắc lỗi.'],
      ['Expand', 'Phát triển luận điểm thành đoạn có bố cục.'],
    ] },
  { name: 'Pre-IELTS', band: '5.0 – 5.5', classHours: 50, tutoringHours: 25,
    learnerProfile: 'Giao tiếp khá tự tin nhưng còn ít tiếp xúc với dạng đề, từ vựng học thuật và chủ đề xã hội trong IELTS.',
    learnerNeeds: 'Hệ thống hóa kiến thức, mở rộng vốn từ theo chủ đề và làm quen dạng bài của cả bốn kỹ năng.',
    focus: [
      ['Essence', 'Dùng cấu trúc phù hợp với ngữ cảnh học thuật.'],
      ['System', 'Dự đoán nội dung từ chủ đề bài nghe.'],
      ['Connect', 'Xây vốn từ theo chủ đề IELTS.'],
      ['Articulation', 'Diễn đạt lại khi thiếu từ trong bài Nói.'],
      ['Push', 'Luyện từng dạng bài Nghe và Đọc theo mức đạt.'],
      ['Expand', 'Thêm lý do và ví dụ cho bài Nói, Viết.'],
    ] },
  { name: 'IELTS Foundation', band: '5.5 – 6.5', classHours: 70, tutoringHours: 35,
    learnerProfile: 'Đã có nền tảng bốn kỹ năng và biết cấu trúc bài thi nhưng còn thiếu kinh nghiệm làm đề.',
    learnerNeeds: 'Nắm tiêu chí chấm điểm, luyện chuyên sâu từng kỹ năng và sửa các lỗi nhỏ thường lặp lại.',
    focus: [
      ['System', 'Bám ý chính khi bài nghe có nhiều chi tiết.'],
      ['Connect', 'Ghi nhớ cụm từ theo chủ đề thường gặp.'],
      ['Articulation', 'Diễn đạt lại ý để giữ mạch trả lời.'],
      ['Push', 'Luyện lại đoạn sai theo mức đạt của mình.'],
      ['Expand', 'Nối luận điểm với dẫn chứng cụ thể.'],
    ] },
  { name: 'IELTS Intensive', band: '6.5 – 7.5', classHours: 70, tutoringHours: 35,
    learnerProfile: 'Đã luyện IELTS nhiều nhưng điểm còn chững. Có thể nhầm dạng bài, khó theo mạch bài nghe hoặc diễn đạt chưa tự nhiên.',
    learnerNeeds: 'Rà soát điểm yếu từng kỹ năng, chọn chiến thuật theo dạng đề và luyện đề có nhận xét cụ thể.',
    focus: [
      ['System', 'Theo mạch bài nghe dài trước khi chốt chi tiết.'],
      ['Connect', 'Củng cố cụm từ cho chủ đề khó.'],
      ['Articulation', 'Linh hoạt giải thích ý khi gặp câu hỏi lạ.'],
      ['Push', 'Tập trung luyện lại các đoạn Nghe, Đọc hay mất điểm.'],
      ['Expand', 'Đào sâu lập luận và chọn ví dụ sát đề.'],
    ] },
]

function CoursePrinciples({ focus }: { focus: string[][] }) {
  return <ul className="course-principles">
    {focus.map(([name, reason]) => <li key={name}><strong>{name}</strong> – {reason}</li>)}
  </ul>
}

function CourseMore({ name }: { name: string }) {
  return <a className="course-more" href="#consultation" aria-label={`Tìm hiểu thêm về khóa ${name}`}>Tìm hiểu thêm</a>
}

export default function CourseRoadmap() {
  return (
    <section id="course-roadmap" className="course-roadmap" aria-labelledby="course-roadmap-title">
      <div className="wrap">
        <h2 id="course-roadmap-title">Lộ trình học IELTS Online & IELTS Offline tại PPS</h2>
        <table className="course-roadmap-table" aria-labelledby="course-roadmap-title" role="table">
          <thead role="rowgroup">
            <tr role="row">
              <th scope="col" role="columnheader">Khóa học</th>
              <th scope="col" role="columnheader">Đầu vào – Đầu ra mục tiêu</th>
              <th scope="col" role="columnheader">Thời lượng</th>
              <th scope="col" role="columnheader">Đối tượng học</th>
              <th scope="col" role="columnheader">Học sinh cần</th>
              <th scope="col" role="columnheader">Thuốc trong giai đoạn này</th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {courses.map(({ name, band, classHours, tutoringHours, learnerProfile, learnerNeeds, focus }) => (
              <tr key={name} role="row">
                <th scope="row" role="rowheader">{name}<CourseMore name={name} /></th>
                <td className="course-roadmap-band" role="cell"><span aria-hidden="true">Đầu vào – Mục tiêu</span><strong>{band}</strong></td>
                <td className="course-roadmap-duration" role="cell">
                  <strong>{classHours + tutoringHours} giờ</strong>
                  {/* <small className="course-roadmap-hours">
                    <span>{classHours} giờ trên lớp</span>
                    <span className="course-roadmap-hours-plus" aria-hidden="true">+</span>
                    <span>{tutoringHours} giờ gia sư</span>
                  </small> */}
                </td>
                <td role="cell">{learnerProfile}</td>
                <td role="cell">{learnerNeeds}</td>
                <td className="course-roadmap-focus" role="cell"><CoursePrinciples focus={focus} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        <ol className="course-roadmap-mobile" aria-label="Các khóa học IELTS Online PPS">
          {courses.map(({ name, band, classHours, tutoringHours, learnerProfile, learnerNeeds, focus }, index) => (
            <li key={name}>
              <div className="course-mobile-head">
                <strong>{index < 3 ? `Academic English ${index + 1} (${name})` : name}</strong>
                <span className="course-mobile-band">{band.replace(' – ', ' → ')}</span>
                <span className="course-mobile-total">{classHours + tutoringHours} giờ</span>
              </div>
              <div className="course-mobile-details">
                <p>{classHours} giờ + {tutoringHours} giờ gia sư</p>
                <p><strong>Đối tượng học</strong><br />{learnerProfile}</p>
                <p><strong>Học sinh cần</strong><br />{learnerNeeds}</p>
                <p><strong>Thuốc trong giai đoạn này</strong></p>
                <CoursePrinciples focus={focus} />
                <CourseMore name={name} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
