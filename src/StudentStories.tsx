import { useEffect, useRef, useState } from 'react'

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
  videoUrl?: string
}

const stories: StudentStory[] = [
  {
    name: "Nguyễn Trọng Quý",
    focus: 'Bí ý khi viết',
    pain: 'Nhìn biểu đồ mà chưa biết viết gì trước?',
    journey: "Quý đã từng là 1 người mất nhiều thời gian để tìm hướng đi cho việc diễn giải biểu đồ writing, nhìn mà không biết viết yếu tố nào để đạt điểm cao. Quý đã tìm đến ESCAPE và thật bất ngờ, Quý nhận thấy tư duy học của mình trước giờ là sai!.",
    studyNote: "Bạn đã dành hơn 20 giờ trau dồi cùng chuyên gia. Kết hợp khi ôn luyện ở nhà theo ESCAPE và thành tích tăng đáng kinh ngạc với 8.0 IELTS.",
    reflection: 'Bây giờ khi nhìn một biểu đồ, bạn đã nắm được yếu tố đắt giá của bài và cách triển khai chuẩn IELTS.',
    school: "Trường THCS Nguyễn Du",
    score: "8.0",
    photo: "/student-stories/testimonial-1.webp",
  },
  {
    name: "Nguyễn Anh Nhật Minh",
    focus: 'Sợ mắc lỗi',
    pain: 'Sợ sai đến mức ngại thử?',
    journey: "Là 1 học viên khá rụt rè và sợ sai khi gọi đến tên, qua những lần được góp ý nhẹ nhàng và đưa thêm cách học ESCAPE Minh đã bớt lo lắng hơn khi bị mắc lỗi và tiếp thu phát triển bản thân rất nhanh.",
    studyNote: "Trong các buổi học, lời góp ý từ thầy cô trở thành điều cụ thể để ôn lại. Khi tự học ở nhà, bạn có thể xem lại một lỗi đã được sửa rồi thử nói lại câu đó cùng ESCAPE.",
    reflection: "Hiện tại Minh tự tin hơn rất nhiều và gỡ bỏ đi được nỗi sợ tiềm thức.",
    school: "Trường THCS Nguyễn Du",
    score: "7.5",
    photo: "/student-stories/testimonial-2.webp",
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

function StudentCard({ story }: { story: StudentStory }) {
  const { score, initialBand, photo } = story
  return (
    <article className="student-story">
      <div className="student-story-aside">
        <div className="student-story-profile">
          {photo && <img src={photo} alt="" width={78} height={78} loading="lazy" />}
          <div>
            <h3>{story.name}</h3>
            {story.school && <p>{story.school}</p>}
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
        <p>{story.journey}</p>
        <p className="student-study-note">{story.studyNote}</p>
        {story.quote ? <blockquote>{story.reflection}</blockquote> : <p className="student-reflection">{story.reflection}</p>}
        {story.videoUrl && <a className="button secondary" href={story.videoUrl}>Xem video chia sẻ</a>}
      </div>
    </article>
  )
}

function StudentOverview() {
  const viewport = useRef<HTMLDivElement>(null)
  const firstPass = useRef<HTMLOListElement>(null)
  const manualScrollUntil = useRef(0)

  useEffect(() => {
    const region = viewport.current
    const list = firstPass.current
    if (!region || !list) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let lastTime = 0
    let position = region.scrollTop

    function move(now: number) {
      if (!region || !list) return
      if (lastTime && now >= manualScrollUntil.current && !region.matches(':hover, :focus-within')) {
        position = (position + Math.min(now - lastTime, 50) * .027) % list.offsetHeight
        region.scrollTop = position
      } else {
        position = region.scrollTop
      }
      lastTime = now
      frame = requestAnimationFrame(move)
    }

    function sync() {
      cancelAnimationFrame(frame)
      lastTime = 0
      if (!motion.matches) frame = requestAnimationFrame(move)
    }

    motion.addEventListener('change', sync)
    sync()
    return () => {
      cancelAnimationFrame(frame)
      motion.removeEventListener('change', sync)
    }
  }, [])

  const holdScroll = () => { manualScrollUntil.current = performance.now() + 3500 }

  return (
    <div className="student-overview">
      <div className="student-overview-viewport" ref={viewport} role="region" aria-label="Năm câu chuyện học viên"
        tabIndex={0} onWheel={holdScroll} onTouchStart={holdScroll} onTouchMove={holdScroll}>
        <ol className="student-overview-list" ref={firstPass}>
          {stories.map(story => <li key={story.focus}><StudentCard story={story} /></li>)}
        </ol>
        <ol className="student-overview-list student-overview-repeat" aria-hidden="true" inert>
          {stories.map(story => <li key={story.focus}><StudentCard story={story} /></li>)}
        </ol>
      </div>
    </div>
  )
}

export default function StudentStories() {
  const [selected, setSelected] = useState<number | 'overview'>('overview')

  return (
    <section id="stories" className="wrap section-pad student-stories" aria-labelledby="student-stories-title">
      <header className="student-stories-heading">
        <h2 id="student-stories-title">Từ loay hoay đến biết cách học</h2>
        <ul className="student-pain-list">
          <li>Đọc đề Writing mà chưa biết bắt đầu từ đâu.</li>
          <li>Hiểu bài nhưng ngại lên tiếng vì sợ nói sai.</li>
          <li>Luyện đều mà điểm IELTS vẫn chững lại.</li>
        </ul>
        <p>Cùng xem sơ qua xem bạn có gặp vướng mắc như những học viên đã từng tới PPS và cách họ thay đổi cách học nhé.</p>
      </header>

      <ol className="student-journey" aria-label="Chọn câu chuyện học viên">
        <li><button type="button" aria-pressed={selected === 'overview'} aria-controls="student-story-panel" onClick={() => setSelected('overview')}>Tổng quan</button></li>
        {stories.map(({ focus }, index) => (
          <li key={focus}>
            <button type="button" aria-pressed={selected === index} aria-controls="student-story-panel" onClick={() => setSelected(index)}>{focus}</button>
          </li>
        ))}
      </ol>

      <div id="student-story-panel" aria-live={selected === 'overview' ? 'off' : 'polite'}>
        {selected === 'overview'
          ? <StudentOverview />
          : <StudentCard key={stories[selected].focus} story={stories[selected]} />}
      </div>
    </section>
  )
}
