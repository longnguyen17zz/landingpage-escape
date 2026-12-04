import './course-roadmap.css'

const courses = [
  { name: 'AE1', band: '0 – 3.0', sessions: 20, classHours: 40, tutoringHours: 20, focus: 'Xây dựng nền tảng tiếng Anh A2' },
  { name: 'AE2', band: '3.0 – 4.0', sessions: 20, classHours: 40, tutoringHours: 20, focus: 'Phát triển khả năng diễn đạt B1' },
  { name: 'AE3', band: '4.0 – 5.0', sessions: 20, classHours: 40, tutoringHours: 20, focus: 'Phát triển tư duy và lập luận' },
  { name: 'Pre-IELTS', band: '5.0 – 5.5', sessions: 25, classHours: 50, tutoringHours: 25, focus: 'Chuyển tiếp sang luyện thi IELTS' },
  { name: 'IELTS Foundation', band: '5.5 – 6.5', sessions: 35, classHours: 70, tutoringHours: 35, international: true, focus: 'Luyện thi IELTS toàn diện' },
  { name: 'IELTS Intensive', band: '6.5 – 7.5', sessions: 35, classHours: 70, tutoringHours: 35, international: true, focus: 'Luyện thi IELTS chuyên sâu' },
]

export default function CourseRoadmap() {
  return (
    <section id="course-roadmap" className="course-roadmap" aria-labelledby="course-roadmap-title">
      <div className="wrap">
        <h2 id="course-roadmap-title">Lộ trình học IELTS Online PPS</h2>
        <table className="course-roadmap-table" aria-labelledby="course-roadmap-title" role="table">
          <thead role="rowgroup">
            <tr role="row">
              <th scope="col" role="columnheader">Khóa học</th>
              <th scope="col" role="columnheader">Đầu vào – Đầu ra mục tiêu</th>
              <th scope="col" role="columnheader">Số buổi và thời lượng</th>
              <th scope="col" role="columnheader">Giáo viên</th>
              <th scope="col" role="columnheader">Trọng tâm</th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {courses.map(({ name, band, sessions, classHours, tutoringHours, international, focus }) => (
              <tr key={name} role="row">
                <th scope="row" role="rowheader">{name}</th>
                <td className="course-roadmap-band" role="cell"><span aria-hidden="true">Đầu vào – Mục tiêu</span><strong>{band}</strong></td>
                <td className="course-roadmap-duration" role="cell">
                  <strong>{sessions} buổi chính</strong>
                  <small className="course-roadmap-hours">
                    <span>{classHours} giờ trên lớp</span>
                    <span className="course-roadmap-hours-plus" aria-hidden="true">+</span>
                    <span>{tutoringHours} giờ gia sư</span>
                  </small>
                </td>
                <td className="course-roadmap-teachers" role="cell"><span aria-hidden="true">Giáo viên</span>{international ? '70% GVVN – 30% GVNN' : '100% GVVN'}</td>
                <td className="course-roadmap-focus" role="cell"><span aria-hidden="true">Trọng tâm</span>{focus}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <ol className="course-roadmap-mobile" aria-label="Các khóa học IELTS Online PPS">
          {courses.map(({ name, band, sessions, classHours, tutoringHours, international, focus }, index) => (
            <li key={name}>
              <details>
                <summary>
                  <strong>{index < 3 ? `Academic English ${index + 1} (${name})` : name}</strong>
                  <span className="course-mobile-band">{band.replace(' – ', ' → ')}</span>
                  <span className="course-mobile-total">{classHours + tutoringHours} giờ</span>
                </summary>
                <div className="course-mobile-details">
                  <p><strong>{sessions} buổi chính</strong> · {classHours} giờ trên lớp + {tutoringHours} giờ gia sư</p>
                  <p><strong>Giáo viên</strong> {international ? '70% GVVN – 30% GVNN' : '100% GVVN'}</p>
                  <p><strong>Trọng tâm</strong> {focus}</p>
                </div>
              </details>
            </li>
          ))}
        </ol>
        <p className="course-roadmap-note">GVVN là giáo viên Việt Nam. GVNN là giáo viên nước ngoài.</p>
      </div>
    </section>
  )
}
