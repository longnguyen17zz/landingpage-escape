import { useState, type MouseEvent } from 'react'

const scenarios = [
  {
    label: 'Khó chọn cấu trúc',
    method: 'Essence',
    source: 'essence',
    skill: 'Ngữ pháp',
    cues: ['Khả năng chung', 'Trải nghiệm của tôi'],
    phrases: ['Online learning can save time.', 'Online learning saves me time.'],
    insight: 'Chọn cấu trúc theo điều bạn muốn nói.',
  },
  {
    label: 'Khó nối từ',
    method: 'Connect',
    source: 'connect-vocabulary',
    skill: 'Từ vựng',
    cues: ['online classes', 'save time', 'get to school'],
    phrases: ['Online classes save me time because I don’t have to get to school.'],
    insight: 'Nối các cụm từ với nhau để nhớ trong ngữ cảnh.',
  },
  {
    label: 'Bí ý viết tiếp',
    method: 'Expand',
    source: 'expand',
    skill: 'Viết',
    cues: ['Tiện cho ai?', 'Tiện ở điểm nào?'],
    phrases: ['For students who live far from school, online classes can save travel time.'],
    insight: 'Đặt câu hỏi cho ý đã có để tìm được điều cần viết tiếp.',
  },
]

export default function EscapeDiscovery({ onConsult }: {
  onConsult: (event: MouseEvent<HTMLAnchorElement>, source: string, skill: string) => void
}) {
  const [selected, setSelected] = useState<number | null>(null)
  const scenario = selected === null ? null : scenarios[selected]

  return (
    <section id="escape-discovery" className="wrap escape-discovery" aria-labelledby="discovery-title" tabIndex={-1}>
      <h2 id="discovery-title">Khi viết tiếng Anh, bạn thường mắc ở đâu?</h2>
      <div className="discovery-options" role="group" aria-labelledby="discovery-title">
        {scenarios.map(({ label }, index) => (
          <button key={label} type="button" aria-pressed={selected === index} aria-controls="discovery-response"
            onClick={() => setSelected(index)}>{label}</button>
        ))}
      </div>
      <div id="discovery-response" className="discovery-stage">
        <p className="discovery-sentence" lang="en">Online learning is convenient.</p>
        <div aria-live="polite">
          {scenario && <div className={'discovery-reveal discovery-' + scenario.source} key={scenario.source}>
            <ul className="discovery-cues">
              {scenario.cues.map(cue => <li key={cue}>{cue}</li>)}
            </ul>
            <div className="discovery-phrases">
              {scenario.phrases.map(phrase => <p lang="en" key={phrase}>{phrase}</p>)}
            </div>
            <p className="discovery-insight"><strong>{scenario.method}</strong> — {scenario.insight}</p>
          </div>}
        </div>
      </div>
      {scenario && <div className="discovery-followup">
        <a className="button" href={'?source=' + scenario.source + '#consultation'}
          onClick={event => onConsult(event, scenario.source, scenario.skill)}>Cùng PPS tìm cách luyện phù hợp</a>
        <a href="#principles">Xem sáu nguyên tắc ESCAPE</a>
      </div>}
    </section>
  )
}
