import { useEffect, useRef, useState, type FormEvent } from 'react'
import { calltimes, goals, levels, isLeadEnabled, isLeadMock, privacyUrl, readLead, submitLead, validateLead, type Lead } from './lead'
import './consultation.css'

type Feedback = { kind: 'pending' | 'success' | 'error'; message: string }

export default function Consultation({ source }: { source: string }) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const enabled = ready && isLeadEnabled
  const [feedback, setFeedback] = useState<Feedback>()
  const [invalidField, setInvalidField] = useState<string>()
  const inFlight = useRef(false)
  const request = useRef<{ fingerprint: string; id: string; lead: Lead } | undefined>(undefined)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!enabled || inFlight.current) return
    const form = event.currentTarget
    const lead = readLead(new FormData(form), source)
    const validation = validateLead(lead)
    if (validation) {
      setInvalidField(validation.field)
      setFeedback({ kind: 'error', message: validation.message })
      form.querySelector<HTMLElement>(`[name="${validation.field}"]`)?.focus()
      return
    }

    setInvalidField(undefined)
    const fingerprint = JSON.stringify({ ...lead, timestamp: undefined })
    if (request.current?.fingerprint !== fingerprint) {
      request.current = { fingerprint, id: crypto.randomUUID(), lead }
    }
    inFlight.current = true
    setFeedback({ kind: 'pending', message: 'Đang xử lý đăng ký…' })
    try {
      await submitLead(request.current.lead, request.current.id)
      form.reset()
      request.current = undefined
      setFeedback({
        kind: 'success',
        message: isLeadMock ? 'Đã chạy thử biểu mẫu. Dữ liệu ở lại trình duyệt.' : 'PPS Vietnam đã nhận được đăng ký tư vấn của bạn.',
      })
    } catch (error) {
      setFeedback({ kind: 'error', message: error instanceof Error ? error.message : 'Vui lòng thử lại.' })
    } finally {
      inFlight.current = false
    }
  }

  const pending = feedback?.kind === 'pending'
  function fieldState(name: string) {
    return invalidField === name ? { 'aria-invalid': true as const, 'aria-describedby': 'consultation-feedback' } : {}
  }

  return (
    <section id="consultation" className="consultation consultation-campaign" aria-labelledby="consultation-title">
      <div className="consultation-copy">
        <h2 id="consultation-title">Khám phá lộ trình ESCAPE <em>dành riêng cho bạn.</em></h2>
        <p>Cho PPS biết bạn đang ở đâu và muốn đạt band nào. Tư vấn viên sẽ cùng bạn chọn cách luyện phù hợp.</p>
        <ul className="consultation-benefits">
          <li>Chọn giờ thuận tiện hoặc nhắn Zalo trước.</li>
          <li>Bạn có thể nghe tư vấn rồi quyết định có đăng ký học hay không.</li>
        </ul>
        <a className="button secondary consultation-experience" href="https://trainghiem.ppsvietnam.edu.vn/">Đến website trải nghiệm</a>
      </div>
      <form className="consultation-form" onSubmit={handleSubmit} aria-busy={pending} aria-describedby={enabled ? undefined : 'consultation-availability'} noValidate>
        <h3>Đăng ký tư vấn</h3>
        {!enabled && <p id="consultation-availability" className="consultation-status">Biểu mẫu đăng ký tư vấn hiện chưa mở.</p>}
        {isLeadMock && <p className="consultation-status">Chế độ kiểm thử. Vui lòng nhập dữ liệu mẫu.</p>}
        <fieldset className="consultation-fields" disabled={!enabled || pending}>
          <label>Họ tên<input name="name" autoComplete="name" maxLength={80} required {...fieldState('name')} /></label>
          <label>Số điện thoại (có Zalo)
            <input name="phone" type="tel" autoComplete="tel" maxLength={20} required
              aria-describedby="consultation-phone-help" {...fieldState('phone')} />
            <small id="consultation-phone-help">Ví dụ 0912 345 678</small>
          </label>
          {/* <label><span>Trình độ hiện tại <small>(không bắt buộc)</small></span>
            <select name="level" defaultValue="" {...fieldState('level')}>
              <option value="">Chọn trình độ</option>
              {levels.map(level => <option key={level}>{level}</option>)}
            </select>
          </label>
          <label><span>Mục tiêu band <small>(không bắt buộc)</small></span>
            <select name="goal" defaultValue="" {...fieldState('goal')}>
              <option value="">Chọn mục tiêu</option>
              {goals.map(goal => <option key={goal}>{goal}</option>)}
            </select>
          </label>
          <label><span>Giờ tiện nghe máy <small>(không bắt buộc)</small></span>
            <select name="calltime" defaultValue="" {...fieldState('calltime')}>
              <option value="">Lúc nào cũng được</option>
              {calltimes.map(time => <option key={time}>{time}</option>)}
            </select>
          </label> */}
          <label className="consultation-consent">
            <input type="checkbox" name="consent" required {...fieldState('consent')} />
            <span>Tôi đồng ý để PPS Vietnam dùng thông tin này để liên hệ tư vấn. Nếu tôi là người chưa thành niên, tôi đã có sự đồng ý của cha mẹ hoặc người giám hộ.</span>
          </label>
          {privacyUrl && <a className="consultation-policy" href={privacyUrl}>Chính sách bảo mật</a>}
          <button type="submit" className="button button-primary">{pending ? 'Đang gửi…' : 'Gửi thông tin, nhận tư vấn'}</button>
        </fieldset>
        <p id="consultation-feedback" role="status" className="consultation-status" data-state={feedback?.kind}>{feedback?.message}</p>
        <p className="consultation-zalo">Muốn nhắn tin? <a href="https://zalo.me/0906262636">Nhắn Zalo 0906 262 636</a></p>
      </form>
    </section>
  )
}
