import { useEffect, useRef, useState, type FormEvent } from 'react'
import { difficulties, isLeadEnabled, isLeadMock, privacyUrl, readLead, roles, submitLead, validateLead, type Lead } from './lead'

type Feedback = { kind: 'pending' | 'success' | 'error'; message: string }

export default function Consultation({ source, skillPreset }: { source: string; skillPreset?: { skill: string } }) {
  const form = useRef<HTMLFormElement>(null)
  useEffect(() => {
    if (!skillPreset) return
    const choices = form.current?.querySelectorAll<HTMLInputElement>('input[name="difficulties"]')
    const match = choices && Array.from(choices).find(choice => choice.value === skillPreset.skill)
    if (match) match.checked = true
  }, [skillPreset])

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
    <section id="consultation" className="consultation" tabIndex={-1} aria-labelledby="consultation-title">
      <div className="consultation-copy">
        <p>Bắt đầu hành trình ESCAPE</p>
        <h2 id="consultation-title">Nhận tư vấn phương pháp phù hợp</h2>
        <ul className="consultation-benefits">
          <li>Trao đổi về khó khăn bạn gặp khi học tiếng Anh</li>
          <li>Xác định mục tiêu bạn muốn đạt được</li>
          <li>Tìm hiểu cách luyện phù hợp với nhu cầu của bạn</li>
        </ul>
      </div>
      <form ref={form} className="consultation-form" onSubmit={handleSubmit} aria-busy={pending} aria-describedby={enabled ? undefined : 'consultation-availability'} noValidate>
        <h3>Đăng ký tư vấn</h3>
        {!enabled && <p id="consultation-availability" className="consultation-status">Biểu mẫu đăng ký tư vấn hiện chưa mở.</p>}
        {isLeadMock && <p className="consultation-status">Chế độ kiểm thử. Vui lòng nhập dữ liệu mẫu.</p>}
        <fieldset className="consultation-fields" disabled={!enabled || pending}>
          <legend>Thông tin đăng ký</legend>
          <label>Họ và tên<input name="name" autoComplete="name" maxLength={80} required {...fieldState('name')} /></label>
          <label>Số điện thoại<input name="phone" type="tel" autoComplete="tel" maxLength={20} required {...fieldState('phone')} /></label>
          <label>Đối tượng
            <select name="role" defaultValue="" required {...fieldState('role')}>
              <option value="" disabled>Chọn đối tượng</option>
              {roles.map((role) => <option key={role}>{role}</option>)}
            </select>
          </label>
          <fieldset className="consultation-options" {...fieldState('difficulties')}>
            <legend>Khó khăn khi học tiếng Anh (chọn ít nhất một)</legend>
            {difficulties.map((difficulty) => (
              <label key={difficulty}><input type="checkbox" name="difficulties" value={difficulty} /> {difficulty}</label>
            ))}
          </fieldset>
          <label>Mục tiêu (không bắt buộc)<textarea name="goal" maxLength={240} rows={2} {...fieldState('goal')} /></label>
          <label className="consultation-consent">
            <input type="checkbox" name="consent" required {...fieldState('consent')} />
            <span>Tôi đồng ý để PPS Vietnam dùng thông tin này để liên hệ tư vấn. Nếu tôi là người chưa thành niên, tôi đã có sự đồng ý của cha mẹ hoặc người giám hộ.</span>
          </label>
          {privacyUrl && <a href={privacyUrl}>Chính sách bảo mật</a>}
          <button type="submit" className="button button-primary">{pending ? 'Đang gửi…' : 'Gửi đăng ký tư vấn'}</button>
        </fieldset>
        <p id="consultation-feedback" role="status" className="consultation-status" data-state={feedback?.kind}>{feedback?.message}</p>
      </form>
    </section>
  )
}
