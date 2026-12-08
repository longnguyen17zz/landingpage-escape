import { useEffect, useRef, useState, type ReactNode } from "react"
import "./demo.css"

function Frame({ children, reset }: { children: ReactNode; reset?: () => void }) {
  return (
    <div className="escape-demo">
      {reset && (
        <div className="escape-demo-top">
          <button type="button" className="escape-demo-reset" onClick={reset}>Đặt lại</button>
        </div>
      )}
      {children}
    </div>
  )
}

function Choices<T extends string>({ options, selected, choose, label }: {
  options: readonly T[]
  selected: T
  choose: (option: T) => void
  label: string
}) {
  return (
    <div className="escape-demo-choices" role="group" aria-label={label}>
      {options.map(option => (
        <button type="button" key={option} aria-pressed={option === selected} onClick={() => choose(option)}>
          {option}
        </button>
      ))}
    </div>
  )
}

const tenseOptions = ["I lived here for five years", "I have lived here for five years"] as const

function DemoAction({ revealed, onToggle, label }: { revealed: boolean; onToggle: () => void; label: string }) {
  return <div className="chapter-demo-action">
    {!revealed && <span className="chapter-demo-arrow" aria-hidden="true"><span>➮</span></span>}
    <button type="button" aria-pressed={revealed} onClick={onToggle}>{label}</button>
  </div>
}

function EssenceSentence() {
  const [joined, setJoined] = useState(false)
  return (
    <Frame>
      <div aria-live="polite">
        {!joined && <p>Một số người sẽ chỉ máy móc như sau:</p>}
        {joined && <p>Bạn thấy có điểm gì khác lạ? Còn đơn giản và công thức hóa không?</p>}
        <p className="chapter-sentence chapter-essence-example" key={String(joined)} lang="en">
          {joined ? <>Hoi An, <mark>which is a beautiful town</mark>, attracts many tourists every year.</> : <>Hoi An is a beautiful town.<br />Many tourists visit it every year.</>}
        </p>
        <div className="chapter-essence-meaning">
          <p><strong>Nghĩa</strong> {joined ? 'Hội An, một thị trấn xinh đẹp, thu hút nhiều du khách mỗi năm.' : 'Hội An là một thị trấn xinh đẹp. Nhiều du khách đến đó mỗi năm.'}</p>
          {/* {!joined && <p>Câu từ khá cứng nhắc và công thức hóa không uyển chuyển trong cách dùng</p>} */}
          {joined && <p><strong>Essence giúp gì?</strong> Đưa mệnh đề <em lang="en">which is a beautiful town</em> bổ sung thông tin về Hội An. Ý chính vẫn là Hội An đẹp và thu hút nhiều du khách nhưng lại được đánh giá cực cao.</p>}
        </div>
      </div>
      {!joined && <p><strong>Bạn nghĩ câu này đã đủ ăn điểm?</strong></p>}
      <DemoAction revealed={joined} onToggle={() => setJoined(!joined)}
        label={joined ? 'Xem lại hai câu gốc' : 'Bấm xem Essence giúp bạn!'} />
      <p className="chapter-experience-link">
        Bài thử này vận dụng mệnh đề quan hệ, một trong <strong>8 yếu tố ngữ pháp</strong> nên thử của PPS.
        {' '}<a className="chapter-experience-nudge" href="https://trainghiem.ppsvietnam.edu.vn/m2">Trải nghiệm phương pháp<PointingHand /></a>
      </p>
    </Frame>
  )
}

function Essence() {
  const [tense, setTense] = useState<(typeof tenseOptions)[number]>(tenseOptions[0])
  const continuing = tense === tenseOptions[1]
  return (
    <Frame>
      <div className="essence-comparison" role="group" aria-label="Chọn câu theo thời gian">
        {tenseOptions.map((option, index) => (
          <button key={option} type="button" aria-pressed={option === tense} onClick={() => setTense(option)}>
            <span className="essence-comparison-label">{index === 0 ? 'Giai đoạn đã qua' : 'Kéo dài đến hiện tại'}</span>
            <span lang="en">{option}</span>
          </button>
        ))}
        <span className="essence-comparison-arrow" aria-hidden="true">→</span>
      </div>
      <div aria-hidden="true" className="escape-demo-timeline">
        <div className="escape-demo-duration" data-continuing={continuing} />
      </div>
      <div className="escape-demo-timeline-labels" aria-hidden="true"><span>Quá khứ</span><span>Hiện tại</span></div>
      <p className="escape-demo-result" aria-live="polite">
        {continuing ? "Khoảng thời gian 5 năm bắt đầu trong quá khứ và kéo dài đến hiện tại. Trong ngữ cảnh này, người nói vẫn sống ở đây." : "Khoảng thời gian 5 năm đã kết thúc trong quá khứ. Trong ngữ cảnh này, người nói hiện không còn sống ở đây."}
      </p>
    </Frame>
  )
}

const stressOptions = ["I", "LOVE", "YOU"] as const
const stressContext = {
  I: { jane: "No one loves me, no one!", emphasis: "Jack nhấn rằng chính mình yêu Jane." },
  LOVE: { jane: "You just like me.", emphasis: "Jack nhấn rằng mình yêu Jane." },
  YOU: { jane: "You love everyone.", emphasis: "Jack nhấn rằng Jane là người mình yêu." },
}
const stressFeedback = {
  I: 'Nhấn I, bạn sẽ nghe ra điều Jack muốn làm rõ: chính anh ấy yêu Jane.',
  LOVE: 'Nhấn love, Jack làm rõ cảm xúc của mình: anh ấy yêu Jane, hơn cả thích.',
  YOU: 'Nhấn you, Jack làm rõ người anh ấy yêu: đó là Jane.',
}

function System({ compact = false }: { compact?: boolean }) {
  const [stress, setStress] = useState<(typeof stressOptions)[number]>("I")
  const [consonants, setConsonants] = useState(false)
  const [mode, setMode] = useState<'stress' | 'sounds'>('stress')
  if (compact) return (
    <Frame>
      <div className="chapter-system">
        <div className="escape-demo-choices" role="group" aria-label="Bài luyện System">
          <button type="button" aria-pressed={mode === 'stress'} onClick={() => setMode('stress')}>Trọng âm câu</button>
          <button type="button" aria-pressed={mode === 'sounds'} onClick={() => setMode('sounds')}>Phụ âm</button>
        </div>
        {mode === 'stress' ? <>
          <p className="chapter-system-prompt">Cùng một câu <q lang="en">I love you</q> từ Jack nói với Jane. Nếu nghe kĩ từng từ, bạn sẽ hiểu khác đi thế nào?</p>
          <div className="chapter-stress-words" role="group" aria-label="Chọn từ được nhấn">
            {stressOptions.map((word, index) => (
              <button type="button" key={word} lang="en" aria-pressed={stress === word} onClick={() => setStress(word)}>
                <span className="chapter-stress-wave" aria-hidden="true">
                  {[7, 15, 24, 17, 9].map((height, bar) => <i key={bar} style={{ height }} />)}
                </span>
                {index === 0 ? 'I' : word.toLowerCase()}
              </button>
            ))}
          </div>
          <p className="chapter-system-feedback" aria-live="polite"><span key={stress}>{stressFeedback[stress]}</span></p>
          <small>→ Khi nghe IELTS, để ý từ nổi bật để bắt ý chính.</small>
        </> : <>
          <p className="chapter-system-prompt">Tách phụ âm để dễ nhận ra từ khi nghe.</p>
          <p className="chapter-sentence" aria-live="polite"><span lang="en">street</span> {consonants ? <mark>s · t · r · t</mark> : '/striːt/'}</p>
          <button type="button" aria-pressed={consonants} onClick={() => setConsonants(!consonants)}>{consonants ? 'Xem phiên âm đầy đủ' : 'Hiện chuỗi phụ âm'}</button>
          <small>Phát âm đầy đủ của từ là /striːt/.</small>
        </>}
      </div>
    </Frame>
  )
  return (
    <Frame reset={() => { setStress("I"); setConsonants(false) }}>
      <h3>Trọng âm trong câu</h3>
      <Choices options={stressOptions} selected={stress} choose={setStress} label="Chọn từ được nhấn" />
      <div className="escape-demo-result" aria-live="polite">
        <p>Jane <q lang="en">{stressContext[stress].jane}</q></p>
        <p>Jack <q lang="en">{stressOptions.map((word, index) => (
          <span key={word}>{index > 0 && " "}{word === stress ? <mark>{word}</mark> : ["I", "love", "you"][index]}</span>
        ))}</q></p>
        <p>{stressContext[stress].emphasis}</p>
      </div>
      <h3>Nhận diện phụ âm</h3>
      <button type="button" aria-pressed={consonants} onClick={() => setConsonants(value => !value)}>Hiện chuỗi phụ âm</button>
      <p aria-live="polite"><span lang="en">street</span> /striːt/ {consonants && <>→ <strong>s t r t</strong></>}</p>
      <small>Chuỗi phụ âm dùng để tập nhận diện âm. Phát âm đầy đủ của từ là /striːt/.</small>
    </Frame>
  )
}

const vocabulary = ["car", "cat", "headphones", "drunk", "banana"]

function ConnectVocabulary() {
  const [connected, setConnected] = useState(false)
  return (
    <Frame>
      <div className="escape-demo-chain" lang="en" data-connected={connected}>
        {vocabulary.map(word => <span key={word}>{word}</span>)}
      </div>
      <p><strong>Từ 5 từ rời rạc xâu chuỗi thành câu chuyện có nghĩa</strong></p>
      <div className="escape-demo-result" aria-live="polite">
        {connected && <>
          <svg className="chapter-story-sketch" viewBox="0 0 216 45" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path d="M10 24v-6a15 15 0 0 1 30 0v6M13 23h2v10h-3a4 4 0 0 1-4-4v-2a4 4 0 0 1 5-4Zm24 0h-2v10h3a4 4 0 0 0 4-4v-2a4 4 0 0 0-5-4Z" />
            <path d="m17 20 2-6 5 4h3l5-4 1 6v7a8 8 0 0 1-16 0Zm5 5h.1m5.9 0h.1m-4 4 1 1 1-1" />
            <path d="M49 25h21m65 0h23" strokeDasharray="2 5" opacity=".55" />
            <path d="M78 29v-6l6-2 5-9h19l8 9 8 2v7h-5m-27 0h17m-26 0h-5m8-9h27m-14-9v9" />
            <circle cx="88" cy="30" r="4" /><circle cx="114" cy="30" r="4" />
            <path d="M182 36c4-7 5-14 4-22m0 2c-2-8-11-10-18-5 7 0 12 2 18 5Zm0 0c3-7 12-10 20-5-8 0-14 3-20 5Zm0 0c-7 0-13 6-13 12 4-5 8-8 13-12Zm0 0c8 1 13 6 14 12-5-5-9-8-14-12Zm-9 20h13" />
          </svg>
          <p className="chapter-response" lang="en">The <mark>drunk</mark> <mark>cat</mark> wearing <mark>headphones</mark> was driving a <mark>car</mark> and crashed into a <mark>banana</mark> tree.</p>
          <p>Con <mark>mèo</mark> <mark>say rượu</mark> đeo <mark>tai nghe</mark>, lái <mark>ô tô</mark> rồi đâm vào cây <mark>chuối</mark>.</p>
        </>}
      </div>
      <DemoAction revealed={connected} onToggle={() => setConnected(!connected)}
        label={connected ? 'Xem lại 5 từ' : 'Connect sẽ làm gì?'} />
      <p className="chapter-experience-link">
        Bài thử này dùng <strong>Phương pháp Từ kết nối</strong> để ghi nhớ từ qua một câu chuyện.
        {' '}<a className="chapter-experience-nudge" href="https://trainghiem.ppsvietnam.edu.vn/m1">Trải nghiệm phương pháp<PointingHand /></a>
      </p>
    </Frame>
  )
}

function ConnectListening() {
  const [prediction, setPrediction] = useState(false)
  return (
    <Frame>
      <p>Chủ đề là tiểu sử Albert Einstein. Bạn đoán đoạn này sẽ nói về điều gì?</p>
      <div aria-live="polite">
        <p lang="en">Albert Einstein {prediction ? <mark>is famous around</mark> : "___ ___ ___"} the world.</p>
        <p lang="en">He is famous {prediction ? <mark>for</mark> : "___"} his work ...</p>
        {prediction && <p className="escape-demo-result chapter-response">Bạn có thể đoán đoạn này nói về công trình khiến Einstein nổi tiếng. Khi nghe thật, kiểm tra xem dự đoán có khớp không.</p>}
      </div>
      <button type="button" aria-pressed={prediction} onClick={() => setPrediction(value => !value)}>{prediction ? 'Thử đoán lại' : 'Xem một cách dự đoán'}</button>
    </Frame>
  )
}

function Articulate() {
  const [showExample, setShowExample] = useState(false)
  return (
    <Frame>
      <div className="escape-demo-story">
        <span className="escape-demo-umbrella" aria-hidden="true">☂</span>
        <h3 lang="en">umbrella</h3>
        <p>Bạn sẽ mô tả vật này thế nào nếu quên từ <em lang="en">umbrella</em>?</p>
        <div aria-live="polite">{showExample && <p className="chapter-response" lang="en">Something you hold over your head to keep yourself dry when it rains.</p>}</div>
      </div>
      {showExample && <p><strong>Quên từ, bạn vẫn có thể nói tiếp.</strong> Đăng ký tư vấn để PPS giúp bạn luyện cách diễn đạt này cho IELTS Speaking.</p>}
      <button type="button" aria-pressed={showExample} onClick={() => setShowExample(!showExample)}>{showExample ? 'Ẩn câu mẫu' : 'Xem một cách nói'}</button>
    </Frame>
  )
}

const pushScores = [40, 60, 60, 60, 70]
const pushTarget = 70

function Push() {
  const [attempt, setAttempt] = useState(1)
  const [support, setSupport] = useState(false)
  const passed = attempt === 5
  const needsHint = attempt === 4 && !support
  const score = pushScores[attempt - 1]
  const step = attempt + Number(support)
  const totalSteps = 6
  const instruction = passed
    ? `Bạn đã đạt mục tiêu ${pushTarget}%. Có thể chuyển sang bài tiếp theo.`
    : needsHint
      ? 'Sau 4 lượt vẫn vướng cùng một đoạn. Đây là lúc xin gợi ý đúng chỗ.'
      : support
        ? 'Gợi ý mẫu: nghe lại đoạn từ 1:25 và tập trung vào câu bạn chưa bắt được.'
        : `Còn ${pushTarget - score} điểm phần trăm nữa để đạt mục tiêu. Nghe lại đoạn chưa rõ rồi thử trả lời lần nữa.`

  function advance() {
    if (passed) {
      setAttempt(1)
      setSupport(false)
    } else if (needsHint) {
      setSupport(true)
    } else {
      setAttempt(attempt + 1)
    }
  }
  return (
    <Frame>
      <p><strong>Mô phỏng một bài luyện nghe</strong></p>
      <div aria-live="polite">
        <p>Lượt {attempt} · Đúng <strong>{score}%</strong> · Mục tiêu <strong>{pushTarget}%</strong></p>
        <progress value={score} max={100} aria-label={`Tỷ lệ câu đúng mô phỏng, mục tiêu ${pushTarget}%`} />
        <p className="chapter-response" key={instruction}>{instruction}</p>
        <div className="push-demo-progress">
          <div className="push-demo-dots" aria-hidden="true">
            {Array.from({ length: totalSteps }, (_, index) => <span key={index} data-step={
              index + 1 === step ? 'current' : index + 1 < step ? 'complete' : 'upcoming'
            } />)}
          </div>
          <small>Bước {step}/{totalSteps} · {passed ? 'Hoàn tất' : `Còn ${totalSteps - step} lần bấm`}</small>
        </div>
        {passed && <p><strong>Luyện đúng đoạn còn vướng giúp bạn biết cần cải thiện gì ở lượt sau.</strong> Đăng ký tư vấn để PPS giúp bạn đặt mục tiêu Nghe và Đọc phù hợp với trình độ hiện tại.</p>}
      </div>
      <button type="button" onClick={advance}>{passed ? 'Xem lại từ đầu' : needsHint ? 'Xem gợi ý' : support ? 'Thử lại sau gợi ý' : 'Giả lập lượt nghe tiếp'}</button>
    </Frame>
  )
}

const holidayBranches = [
  { question: 'Đi đâu?', answer: 'Ha Long Bay', followup: 'Cảnh ở đó thế nào?' },
  { question: 'Đi với ai?', answer: 'my family', followup: 'Bạn cảm thấy ra sao khi đi cùng họ?' },
  { question: 'Đi khi nào?', answer: 'last summer', followup: 'Vì sao bạn có thời gian đi?' },
]

function Expand() {
  const [open, setOpen] = useState<number[]>([])
  const [details, setDetails] = useState<number[]>([])
  const resultContent = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const content = resultContent.current
    const container = content?.parentElement
    if (!content || !container || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => {
      container.style.setProperty('--expand-result-height', `${content.offsetHeight}px`)
    })
    observer.observe(content)
    return () => observer.disconnect()
  }, [])

  const toggle = (index: number) => {
    setOpen(current => current.includes(index) ? current.filter(item => item !== index) : [...current, index])
    setDetails(current => current.filter(item => item !== index))
  }

  return <Frame>
    <p className="expand-map-prompt">Mở từng nhánh để biến một câu ngắn thành một đoạn kể.</p>
    <div className="expand-map-result" aria-live="polite">
      <div ref={resultContent} className="expand-map-result-content">
        <p><strong>Đề bài</strong> <span lang="en">Describe a memorable holiday you went on.</span></p>
        <strong>{open.length ? 'Đoạn kể sau khi phát triển ý' : 'Ý ban đầu'}</strong>
        <p lang="en">
          {open.includes(2) && <><mark>Last summer</mark>{details.includes(2) && <>, <mark>when I was on a break from school</mark></>}, </>}
          I went {open.includes(0) ? <>to <mark>Ha Long Bay</mark></> : 'on holiday'}
          {open.includes(1) && <> with <mark>my family</mark></>}.
          {details.includes(0) && <> When I arrived, <mark>the view of the limestone islands was what struck me first</mark>.</>}
          {details.includes(1) && (details.includes(0)
            ? <> <mark>Taking in that view with my family</mark> helped me unwind.</>
            : <> What I enjoyed most about the trip was <mark>spending time with my family</mark>, which helped me unwind.</>)}
        </p>
      </div>
    </div>
    <div className="expand-map">
      <strong className="expand-map-root">Kỳ nghỉ</strong>
      <ul className="expand-map-branches">
        {holidayBranches.map(({ question, answer, followup }, index) => {
          const visible = open.includes(index)
          const expanded = details.includes(index)
          return <li key={question}>
            <button type="button" className="expand-map-node" aria-expanded={visible} aria-controls={'expand-branch-' + index} onClick={() => toggle(index)}>
              <span>{question} {visible && <small lang="en">{answer}</small>}</span><span aria-hidden="true">{visible ? '−' : '+'}</span>
            </button>
            <div id={'expand-branch-' + index} className="expand-map-child" hidden={!visible}>
              <button type="button" aria-pressed={expanded} onClick={() => setDetails(current => expanded ? current.filter(item => item !== index) : [...current, index])}>
                {followup}
              </button>
            </div>
          </li>
        })}
      </ul>
    </div>
    {open.length > 0 && <p><strong>Một câu ngắn có thể thành cả đoạn kể khi bạn biết hỏi tiếp.</strong> Đăng ký tư vấn để PPS giúp bạn luyện cách phát triển ý cho IELTS Speaking.</p>}
  </Frame>
}

export default function Demo({ id, compact = false }: { id: string; compact?: boolean }) {
  switch (id) {
    case "essence": return compact ? <EssenceSentence /> : <Essence />
    case "system": return <System compact={compact} />
    case "connect-vocabulary": return <ConnectVocabulary />
    case "connect-listening": return <ConnectListening />
    case "articulate": return <Articulate />
    case "push": return <Push />
    case "expand": return <Expand />
    default: return null
  }
}
import PointingHand from './PointingHand'
