import { useState } from 'react'
import QuyStory, { type StudentJourney } from './QuyStory'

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

const journeys: Record<string, Pick<StudentJourney, 'title' | 'steps' | 'method'>> = {
  'Sợ mắc lỗi': {
    title: 'Từ sợ mắc lỗi đến IELTS 7.5',
    steps: [
      'Anh Nhật Minh từng ngại trả lời khi bị gọi tên vì sợ mắc lỗi. Khi luyện nói, biết mình cần nhấn từ nào giúp câu trả lời rõ ý hơn.',
      'System cho bạn thử nhấn từng từ trong cùng một câu. Nhấn “I” làm rõ ai nói, còn nhấn “love” làm rõ mức độ tình cảm.',
      'Minh đạt IELTS 7.5. Bạn chia sẻ rằng cách góp ý nhẹ nhàng của thầy cô giúp mình tự tin hơn khi nói.',
      'Chọn I, love hoặc you để xem đổi trọng âm thì ý người nghe nhận được thay đổi thế nào.',
    ],
    method: { href: '#system', name: 'System' },
  },
  'Dễ nản khi luyện': {
    title: 'Từ áp lực tự luyện đến IELTS 7.5',
    steps: [
      'Minh Quân từng thấy áp lực khi tự ôn. Nếu bạn cũng dễ nản vì học từ hôm nay rồi hôm sau lại quên, hãy thử đổi cách ghi nhớ.',
      'Connect nối những từ như cat, car và banana vào cùng một cảnh. Khi cần gọi lại từ, bạn có thể tua lại cảnh đó trong đầu.',
      'Quân đạt IELTS 7.5. Bạn chia sẻ rằng được góp ý nhẹ nhàng giúp mình bớt áp lực và có động lực luyện tiếp.',
      'Thử nối năm từ thành một cảnh, rồi kể lại xem bạn nhớ được bao nhiêu từ.',
    ],
    method: { href: '#connect-vocabulary', name: 'Connect' },
  },
  'Hổng nền tảng': {
    title: 'Từ vướng ngữ pháp đến IELTS 7.0',
    steps: [
      'Ngọc Anh từng khó vận dụng những gì đã học khi giao tiếp. Khi bí cách diễn đạt, câu nói rất dễ dừng giữa chừng.',
      'Articulate giúp bạn nói tiếp bằng cách giải thích công dụng. Nếu quên từ “umbrella”, bạn vẫn có thể mô tả đó là vật che mưa cầm trên đầu.',
      'Ngọc Anh đạt IELTS 7.0 và tự tin hơn khi dùng tiếng Anh.',
      'Thử mô tả chiếc ô bằng những từ bạn biết, rồi đối chiếu với câu mẫu.',
    ],
    method: { href: '#articulate', name: 'Articulate' },
  },
  'Ngại giao tiếp': {
    title: 'Từ ngại giao tiếp đến IELTS 7.5',
    steps: [
      'Quốc Nhật Minh có vốn từ và ngữ pháp nhưng ít cơ hội vận dụng. Tự luyện cũng dễ chững nếu chưa biết lượt sau cần cải thiện điều gì.',
      'Push đặt mức cần đạt cho bài Nghe hoặc Đọc. Làm lại để cải thiện, rồi xin gợi ý đúng đoạn nếu nhiều lượt vẫn vướng cùng một chỗ.',
      'Minh đạt IELTS 7.5. Bạn chia sẻ rằng sau quá trình học ở PPS, mình tự tin hơn khi dùng tiếng Anh hằng ngày.',
      'Thử bài nghe mô phỏng với mốc 70% và xem bạn sẽ làm gì khi điểm dừng ở 60%.',
    ],
    method: { href: '#push', name: 'Push' },
  },
}

const expandJourney: StudentJourney = {
  name: 'Học viên ẩn danh',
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

export default function StudentStories() {
  const [selected, setSelected] = useState<number | 'quy' | 'expand'>('quy')

  function nextStory() {
    setSelected(current => {
      if (current === 'expand') return 'quy'
      if (current === 'quy') return 1
      return current + 1 < stories.length ? current + 1 : 'expand'
    })
    requestAnimationFrame(() => {
      const active = document.querySelector<HTMLButtonElement>('#stories .student-journey button[aria-pressed="true"]')
      active?.focus({ preventScroll: true })
      active?.scrollIntoView({ block: 'center', inline: 'nearest' })
    })
  }

  return (
    <section id="stories" className="wrap section-pad student-stories" aria-labelledby="student-stories-title">
      <header className="student-stories-heading">
        <h2 id="student-stories-title">Từ loay hoay đến biết cách học</h2>
        <ul className="student-pain-list">
          <li>Đọc đề Writing mà chưa biết bắt đầu từ đâu.</li>
          <li>Hiểu bài nhưng ngại lên tiếng vì sợ nói sai.</li>
          <li>Luyện đều mà điểm IELTS vẫn chững lại.</li>
        </ul>
        <p className="student-stories-intro">Cùng xem sơ qua xem bạn có gặp vướng mắc như những học viên đã từng tới PPS và cách họ thay đổi cách học nhé.</p>
        <p className="student-stories-mobile-intro">Cùng xem những câu chuyện của những học viên xuất sắc khi áp dụng ESCAPE nhé.</p>
      </header>

      <ol className="student-journey student-journey-with-feature" aria-label="Chọn câu chuyện học viên">
        <li><button type="button" aria-pressed={selected === 'quy'} aria-controls="student-story-panel" onClick={() => setSelected('quy')}>Chuyện của Quý</button></li>
        {stories.slice(1).map(({ focus, name }, index) => (
          <li key={focus}>
            <button type="button" aria-pressed={selected === index + 1} aria-controls="student-story-panel" onClick={() => setSelected(index + 1)}>Chuyện của {name.slice(name.indexOf(' ') + 1)}</button>
          </li>
        ))}
        <li><button type="button" aria-pressed={selected === 'expand'} aria-controls="student-story-panel" onClick={() => setSelected('expand')}>Chuyện của học viên ẩn danh</button></li>
      </ol>

      <div id="student-story-panel" aria-live="polite">
        {selected === 'quy' ? <QuyStory onNext={nextStory} />
          : selected === 'expand' ? <QuyStory key="expand" journey={expandJourney} onNext={nextStory} />
          : journeys[stories[selected].focus]
            ? <QuyStory key={stories[selected].focus} journey={{ ...stories[selected], ...journeys[stories[selected].focus] }} onNext={nextStory} />
            : <StudentCard key={stories[selected].focus} story={stories[selected]} />}
      </div>
    </section>
  )
}
