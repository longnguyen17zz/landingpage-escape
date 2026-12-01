import { useState, type ReactNode } from "react"
import "./demo.css"

function Frame({ children, reset, resetAtEnd = false }: {
  children: ReactNode
  reset: () => void
  resetAtEnd?: boolean
}) {
  const resetButton = <button type="button" className="escape-demo-reset" onClick={reset}>Đặt lại</button>
  return (
    <div className="escape-demo">
      {!resetAtEnd && <div className="escape-demo-top">{resetButton}</div>}
      {children}
      {resetAtEnd && <div className="escape-demo-bottom">{resetButton}</div>}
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

function Essence() {
  const [tense, setTense] = useState<(typeof tenseOptions)[number]>(tenseOptions[0])
  const continuing = tense === tenseOptions[1]
  return (
    <Frame reset={() => setTense(tenseOptions[0])} resetAtEnd>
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

function System() {
  const [stress, setStress] = useState<(typeof stressOptions)[number]>("I")
  const [consonants, setConsonants] = useState(false)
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
    <Frame reset={() => setConnected(false)}>
      <div className="escape-demo-chain" lang="en" data-connected={connected}>
        {vocabulary.map(word => <span key={word}>{word}</span>)}
      </div>
      <button type="button" aria-pressed={connected} onClick={() => setConnected(true)}>Kết nối 5 từ</button>
      <div className="escape-demo-result" aria-live="polite">
        {connected && <>
          <span className="escape-demo-vignette" aria-hidden="true">🎧 🐱 🚗 💥 🍌</span>
          <p lang="en">The <mark>drunk</mark> <mark>cat</mark> wearing <mark>headphones</mark> was driving a <mark>car</mark> and crashed into a <mark>banana</mark> tree.</p>
          <p>Con mèo say rượu đeo tai nghe đang lái ô tô và đâm vào cây chuối.</p>
        </>}
      </div>
    </Frame>
  )
}

function ConnectListening() {
  const [prediction, setPrediction] = useState(false)
  return (
    <Frame reset={() => setPrediction(false)}>
      <p>Đọc chủ đề Albert Einstein. Hãy nghĩ đến quốc tịch, năm sinh, công trình và giải Nobel trước khi dự đoán cụm từ phù hợp.</p>
      <div aria-live="polite">
        <p lang="en">Albert Einstein {prediction ? <mark>is famous around</mark> : "___ ___ ___"} the world.</p>
        <p lang="en">He is famous {prediction ? <mark>for</mark> : "___"} his work ...</p>
        {prediction && <p className="escape-demo-result">Cụm từ dự đoán có thể giúp bạn nắm ý chính. Hãy kiểm tra dự đoán khi nghe một bài thật.</p>}
      </div>
      <button type="button" aria-pressed={prediction} onClick={() => setPrediction(value => !value)}>Hiện cụm từ dự đoán</button>
    </Frame>
  )
}

function Articulate() {
  const [listeners, setListeners] = useState(0)
  return (
    <Frame reset={() => setListeners(0)}>
      <div className="escape-demo-story">
        <p lang="en">Passive → Active</p>
        <h3 lang="en">umbrella</h3>
        <p lang="en">Something you hold over your head to keep yourself dry when it rains.</p>
      </div>
      <p>Thẻ truyện minh họa. Tập giải thích bằng tiếng Anh và lặp lại với 4–5 người nghe.</p>
      <div className="escape-demo-signatures" aria-live="polite">
        <span className="escape-demo-sr">{listeners}/5 lượt xác nhận minh họa</span>
        {Array.from({ length: 5 }, (_, index) => <span key={index} aria-hidden="true" data-signed={index < listeners}>{index < listeners ? "✓" : index + 1}</span>)}
      </div>
      <button type="button" aria-disabled={listeners === 5} onClick={() => setListeners(value => Math.min(value + 1, 5))}>Thêm lượt xác nhận minh họa</button>
    </Frame>
  )
}

function Push() {
  const [attempt, setAttempt] = useState(1)
  const [support, setSupport] = useState(false)
  const passed = attempt === 5
  const canRequestSupport = attempt === 4
  const tryAgain = () => {
    if (!passed && (!canRequestSupport || support)) setAttempt(attempt + 1)
  }
  return (
    <Frame reset={() => { setAttempt(1); setSupport(false) }}>
      <p>Dữ liệu mô phỏng. Mức đạt cá nhân trong ví dụ là 50%.</p>
      <div aria-live="polite">
        <p><strong>Lần {attempt} · {passed ? "55%" : "40%"}</strong></p>
        <progress value={passed ? 55 : 40} max={100} aria-label="Tỷ lệ câu đúng mô phỏng" />
        <p>{passed ? "Đạt mức yêu cầu, dừng luyện bài này." : "Chưa đạt mức yêu cầu."}</p>
      </div>
      <div className="escape-demo-choices">
        <button type="button" aria-disabled={passed || (canRequestSupport && !support)} onClick={tryAgain}>Làm lại</button>
        <button type="button" aria-disabled={!canRequestSupport} aria-pressed={support} onClick={() => { if (canRequestSupport) setSupport(true) }}>Xin hỗ trợ</button>
      </div>
      <div aria-live="polite">
        {canRequestSupport && !support && <p>Bạn đã thử 4 lần. Hãy xin hỗ trợ tại vị trí gặp khó khăn.</p>}
        {support && <p>Vị trí cần hỗ trợ trong đoạn nghe minh họa là phút 1:25.</p>}
      </div>
    </Frame>
  )
}

function Expand() {
  const [vertical, setVertical] = useState(false)
  const [horizontal, setHorizontal] = useState(false)
  return (
    <Frame reset={() => { setVertical(false); setHorizontal(false) }}>
      <div className="escape-demo-tree">
        <strong lang="en">Holiday</strong>
        {vertical && (
          <ul className="escape-demo-branches" aria-label="Các câu hỏi cùng lớp">
            <li lang="en">Where?</li><li lang="en">When?</li><li lang="en">Who with?</li>
          </ul>
        )}
        {horizontal && (
          <div className="escape-demo-subtree">
            <strong lang="en">Place · Ha Long Bay</strong>
            <ul className="escape-demo-branches" aria-label="Các câu hỏi lớp tiếp theo">
              <li lang="en">What was the scenery like?</li><li lang="en">How did I feel there?</li>
            </ul>
          </div>
        )}
      </div>
      <div className="escape-demo-choices">
        <button type="button" aria-pressed={vertical} onClick={() => setVertical(true)}>Hướng dọc · Hỏi cùng lớp</button>
        <button type="button" aria-disabled={!vertical} aria-pressed={horizontal} onClick={() => { if (vertical) setHorizontal(true) }}>Hướng ngang · Chọn Place và mở lớp mới</button>
      </div>
      <div aria-live="polite">
        {horizontal ? <p className="escape-demo-result" lang="en">I went to Ha Long Bay with my family last summer. The scenery was beautiful, and I felt relaxed.</p> : vertical && <p>Ba câu hỏi xoay quanh Holiday. Chọn Place để mở lớp ý tiếp theo.</p>}
      </div>
    </Frame>
  )
}

export default function Demo({ id }: { id: string }) {
  switch (id) {
    case "essence": return <Essence />
    case "system": return <System />
    case "connect-vocabulary": return <ConnectVocabulary />
    case "connect-listening": return <ConnectListening />
    case "articulate": return <Articulate />
    case "push": return <Push />
    case "expand": return <Expand />
    default: return null
  }
}
