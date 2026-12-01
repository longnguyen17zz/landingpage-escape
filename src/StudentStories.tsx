import { useEffect, useState } from 'react'

interface StudentStory {
  name: string
  focus: string
  pain: string
  journey: string
  studyNote: string
  reflection: string
  quote?: boolean
  school?: string
  score?: string
  initialBand?: string
  photo?: string
  illustration?: string
  videoUrl?: string
}

const stories: StudentStory[] = [
  {
    name: 'Học viên PPS',
    focus: 'Bí ý khi viết',
    pain: 'Nhìn biểu đồ mà chưa biết viết gì trước?',
    illustration: '📝',
    journey: 'Bạn từng mất nhiều thời gian tìm hướng diễn giải biểu đồ Writing và chưa biết nên chọn ý nào. Khi tìm hiểu ESCAPE, bạn bắt đầu thay đổi cách tiếp cận bài viết.',
    studyNote: 'Bạn đã dành hơn 20 giờ trau dồi cùng chuyên gia. Bạn kết hợp các buổi học với việc ôn luyện ở nhà theo ESCAPE.',
    reflection: 'Bây giờ khi nhìn một biểu đồ, bạn đã nắm được yếu tố đắt giá của bài và cách triển khai chuẩn IELTS.',
  },
  {
    name: 'Học viên PPS',
    focus: 'Sợ mắc lỗi',
    pain: 'Sợ sai đến mức ngại thử?',
    illustration: '💬',
    journey: 'Là 1 học viên khá rụt rè và sợ sai khi gọi đến tên, qua những lần được góp ý nhẹ nhàng và đưa thêm cách học ESCAPE, bạn đã bớt lo lắng hơn khi bị mắc lỗi và tiếp thu phát triển bản thân rất nhanh.',
    studyNote: 'Trong các buổi học, lời góp ý từ thầy cô trở thành điều cụ thể để ôn lại. Khi tự học ở nhà, bạn có thể xem lại một lỗi đã được sửa rồi thử nói lại câu đó cùng ESCAPE.',
    reflection: 'Hiện tại bạn tự tin hơn và gỡ bỏ đi được nỗi sợ tiềm thức.',
  },
  {
    name: 'Đỗ Minh Quân',
    focus: 'Dễ nản khi luyện',
    pain: 'Càng luyện càng áp lực, dễ muốn bỏ cuộc?',
    journey: 'Tự luyện tại nhà và phương pháp chưa đúng đã từng là áp lực lớn trong lòng Quân, nhưng kể từ khi tìm đến PPS và biết đến ESCAPE em đã thấy được 1 góc nhìn khác thú vị về IELTS.',
    studyNote: 'Những lần trao đổi và sửa bài cùng giáo viên giúp việc luyện tập của Quân bớt áp lực hơn. Khi ôn ở nhà, em có thể chia phần còn vướng thành từng bài ngắn để dễ giữ nhịp và áp dụng ESCAPE hiệu quả.',
    reflection: 'Sự kiên nhẫn và thái độ nhiệt tình của các thầy cô giúp Quân cảm thấy mình luôn được hỗ trợ, tạo động lực để em tiếp tục cố gắng và cải thiện bản thân một cách tự nhiên và hiệu quả',
    quote: true,
    school: 'Học viện Tài chính',
    score: '7.5',
    photo: '/student-stories/testimonial-3.webp',
  },
  {
    name: 'Phạm Ngọc Anh',
    focus: 'Hổng nền tảng',
    pain: 'Muốn nói tự tin hơn mà ngữ pháp còn chưa chắc?',
    journey: 'Ngữ pháp là rào cản lớn nhất trong việc luyện giao tiếp của Ngọc Anh ngày trước, cách trau dồi vốn từ và ghi nhớ ngữ pháp của Ngọc Anh chưa đúng nên không mang lại hiệu quả.',
    studyNote: 'Áp dụng ESCAPE cùng sự chỉ dẫn của chuyên gia đã đưa Ngọc Anh tới 1 tư duy mới về việc IELTS, IELTS không hề khó. Một cách ôn tại nhà là lấy cấu trúc vừa học và đặt câu về việc mình làm hằng ngày.',
    reflection: 'Nhờ sự hướng dẫn nhiệt tình và sát sao, Ngọc Anh không chỉ tiến bộ rõ rệt mà còn tự tin hơn rất nhiều trong việc sử dụng tiếng Anh ở mọi tình huống.',
    quote: true,
    school: 'Đại học Kinh tế Quốc dân',
    score: '7.0',
    photo: '/student-stories/testimonial-4.webp',
  },
  {
    name: 'Nguyễn Quốc Nhật Minh',
    focus: 'Ngại giao tiếp',
    pain: 'Biết tiếng Anh nhưng vẫn ngại dùng hằng ngày?',
    journey: 'Nhật Minh chia sẻ rằng em có vốn từ và ngữ pháp nhưng không có môi trường và chưa biết cách vận dụng nâng cao khả năng Speaking, khi tới PPS cùng tìm hiểu ESCAPE em vỡ ra là việc mình ngại và chưa biết cách vận dụng đã giới hạn bản thân mình.',
    studyNote: 'Các buổi học cho Minh hiểu thêm về cách dùng tiếng Anh trong giao tiếp từ ESCAPE. Khi tự ôn ở nhà, em đã áp dụng các kiến thức đã tiếp thu và vận dụng thuần thục nâng band nhánh chóng.',
    reflection: 'Nhờ đó, em không chỉ cải thiện kỹ năng tiếng Anh mà còn tự tin hơn trong giao tiếp hàng ngày.',
    quote: true,
    school: 'Đại học Bách Khoa',
    score: '7.5',
    photo: '/student-stories/testimonial-5.webp',
  },
]

export default function StudentStories() {
  const [selected, setSelected] = useState(0)
  const [missingLocalPhotos, setMissingLocalPhotos] = useState<number[]>([])
  const [localProfiles, setLocalProfiles] = useState<Pick<StudentStory, 'name' | 'school' | 'score' | 'initialBand' | 'journey' | 'studyNote' | 'reflection'>[]>([])
  useEffect(() => {
    if (!import.meta.env.DEV) return
    const controller = new AbortController()
    fetch('/local-student-preview/profiles.json', { signal: controller.signal })
      .then(response => response.ok ? response.json() : [])
      .then(setLocalProfiles)
      .catch(() => {})
    return () => controller.abort()
  }, [])

  const story = stories[selected]
  const localProfile = localProfiles[selected]
  const localPhoto = import.meta.env.DEV && localProfile && !missingLocalPhotos.includes(selected)
    ? '/local-student-preview/testimonial-' + (selected + 1) + '.webp'
    : undefined
  const photo = story.photo ?? localPhoto
  const score = localProfile?.score ?? story.score
  const initialBand = localProfile?.initialBand ?? story.initialBand

  return (
    <section id="stories" className="wrap section-pad student-stories" aria-labelledby="student-stories-title">
      <header className="student-stories-heading">
        <h2 id="student-stories-title">Từ loay hoay đến biết cách học</h2>
        <ul className="student-pain-list">
          <li>Đọc đề Writing mà chưa biết bắt đầu từ đâu.</li>
          <li>Hiểu bài nhưng ngại lên tiếng vì sợ nói sai.</li>
          <li>Luyện đều mà điểm IELTS vẫn chững lại.</li>
        </ul>
        <p>Chọn điều bạn đang vướng để xem học viên PPS đã thay đổi cách học ra sao.</p>
      </header>

      <ol className="student-journey" aria-label="Chọn câu chuyện học viên">
        {stories.map(({ focus }, index) => (
          <li key={focus}>
            <button type="button" aria-pressed={selected === index} aria-controls="student-story-panel" onClick={() => setSelected(index)}>{focus}</button>
          </li>
        ))}
      </ol>

      <div id="student-story-panel" aria-live="polite">
        <article className="student-story" key={story.focus}>
          <div className="student-story-aside">
            <div className="student-story-profile">
              {photo
                ? <img src={photo} alt="" width={78} height={78} loading="lazy"
                  onError={localPhoto ? () => setMissingLocalPhotos(previous => [...previous, selected]) : undefined} />
                : <span className="student-story-illustration" aria-hidden="true">{story.illustration}</span>}
              <div>
                <h3>{localProfile?.name ?? story.name}</h3>
                {(localProfile?.school ?? story.school) && <p>{localProfile?.school ?? story.school}</p>}
              </div>
            </div>
            <dl className="student-progress" tabIndex={0} aria-label="Thời lượng và kết quả học tập">
              <div><dt>Thời lượng học</dt><dd>20–40 giờ</dd></div>
              <div><dt>{initialBand ? 'Band đầu vào' : 'Khoảng band đầu vào'}</dt><dd>IELTS {initialBand ?? '4.0–5.0'}</dd></div>
              {score && <div><dt>Kết quả hiện tại</dt><dd>IELTS {score}</dd></div>}
            </dl>
          </div>
          <div className="student-story-copy">
            <h3 className="student-story-pain">{story.pain}</h3>
            <p>{localProfile?.journey ?? story.journey}</p>
            <p className="student-study-note">{localProfile?.studyNote ?? story.studyNote}</p>
            {story.quote ? <blockquote>{localProfile?.reflection ?? story.reflection}</blockquote> : <p className="student-reflection">{localProfile?.reflection ?? story.reflection}</p>}
            {story.videoUrl && <a className="button secondary" href={story.videoUrl}>Xem video chia sẻ</a>}
          </div>
        </article>
      </div>
    </section>
  )
}
