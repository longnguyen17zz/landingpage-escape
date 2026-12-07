import { useEffect, useRef, useState, type FormEvent } from 'react'
import { calltimes, goals, levels, isLeadEnabled, isLeadMock, privacyUrl, readLead, submitLead, validateLead, validateLeadField, type Lead, type LeadField } from './lead'
import './consultation.css'

const policyLink = privacyUrl || 'https://thongtinhaithay.ppsvietnam.edu.vn/chinh-sach-bao-mat.html'
const consentText = 'Tôi đồng ý để PPS Vietnam sử dụng thông tin trên để liên hệ tư vấn. Nếu chưa thành niên, tôi đã được cha mẹ hoặc người giám hộ đồng ý.'

type Feedback = { kind: 'pending' | 'success' | 'error'; message: string }

export default function Consultation({ source }: { source: string }) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const enabled = ready && isLeadEnabled
  const [feedback, setFeedback] = useState<Feedback>()
  const successDialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = successDialog.current
    if (feedback?.kind === 'success' && dialog && !dialog.open) dialog.showModal()
  }, [feedback])
  const [errors, setErrors] = useState<Partial<Record<LeadField, string>>>({})
  const inFlight = useRef(false)
  const request = useRef<{ fingerprint: string; id: string; lead: Lead } | undefined>(undefined)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!enabled || inFlight.current) return
    const form = event.currentTarget
    const lead = readLead(new FormData(form), source)
    const validation = validateLead(lead)
    if (validation) {
      setErrors(current => ({ ...current, [validation.field]: validation.message }))
      setFeedback(undefined)
      form.querySelector<HTMLElement>(`[name="${validation.field}"]`)?.focus()
      return
    }

    setErrors({})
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
        message: isLeadMock ? 'Gửi thông tin thành công! Đây là bản thử, dữ liệu chưa được gửi đến PPS Vietnam.' : 'PPS Vietnam đã nhận được đăng ký tư vấn của bạn.',
      })
    } catch (error) {
      setFeedback({ kind: 'error', message: error instanceof Error ? error.message : 'Vui lòng thử lại.' })
    } finally {
      inFlight.current = false
    }
  }

  const pending = feedback?.kind === 'pending'
  function fieldState(name: LeadField, helpId?: string) {
    function validate(input: HTMLInputElement | HTMLSelectElement) {
      if (!input.form) return
      const message = validateLeadField(readLead(new FormData(input.form), source), name)
      setErrors(current => ({ ...current, [name]: message }))
    }
    const description = [helpId, errors[name] && `consultation-${name}-error`].filter(Boolean).join(' ')
    return {
      'aria-invalid': errors[name] ? true as const : undefined,
      'aria-describedby': description || undefined,
      onBlur: (event: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => validate(event.currentTarget),
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        if (errors[name]) validate(event.currentTarget)
      },
    }
  }

  function fieldError(name: LeadField) {
    return <span id={`consultation-${name}-error`} className="consultation-field-error" aria-live="polite">{errors[name]}</span>
  }

  return (
    <section id="consultation" className="consultation consultation-campaign" aria-labelledby="consultation-title">
      <div className="consultation-copy">
        <h2 id="consultation-title">Tìm hiểu lộ trình <span className="consultation-title-pair">ESCAPE <em>dành</em></span> <em>riêng cho bạn.</em></h2>
      </div>
      <form className="consultation-form" onSubmit={handleSubmit} aria-busy={pending} aria-describedby={enabled ? undefined : 'consultation-availability'} noValidate>
        <h3>Đăng ký tư vấn</h3>
        {/* {!enabled && <p id="consultation-availability" className="consultation-status">Biểu mẫu đăng ký tư vấn hiện chưa mở.</p>} */}
        {isLeadMock && <p className="consultation-status">Chế độ kiểm thử. Vui lòng nhập dữ liệu mẫu.</p>}
        <fieldset className="consultation-fields" disabled={pending}>
          <label>Họ tên<input name="name" autoComplete="name" maxLength={80} required {...fieldState('name')} />{fieldError('name')}</label>
          <label>Số điện thoại (có Zalo)
            <input name="phone" type="tel" autoComplete="tel" maxLength={20} required
              {...fieldState('phone', 'consultation-phone-help')} />
            <small id="consultation-phone-help">Ví dụ 0912 345 678</small>
            {fieldError('phone')}
          </label>
          <label><span>Trình độ hiện tại <small>(không bắt buộc)</small></span>
            <select name="level" defaultValue="" {...fieldState('level')}>
              <option value="">Chọn trình độ</option>
              {levels.map(level => <option key={level}>{level}</option>)}
            </select>
            {fieldError('level')}
          </label>
          <label><span>Mục tiêu band <small>(không bắt buộc)</small></span>
            <select name="goal" defaultValue="" {...fieldState('goal')}>
              <option value="">Chọn mục tiêu</option>
              {goals.map(goal => <option key={goal}>{goal}</option>)}
            </select>
            {fieldError('goal')}
          </label>
          <label><span>Giờ tiện nghe máy <small>(không bắt buộc)</small></span>
            <select name="calltime" defaultValue="" {...fieldState('calltime')}>
              <option value="">Lúc nào cũng được</option>
              {calltimes.map(time => <option key={time}>{time}</option>)}
            </select>
            {fieldError('calltime')}
          </label>
          <div className="consultation-consent-group">
            <label className="consultation-consent">
              <input type="checkbox" name="consent" required {...fieldState('consent')} />
              <span>{consentText}</span>
            </label>
            {fieldError('consent')}
            <a className="consultation-policy" href={policyLink} target="_blank" rel="noopener noreferrer">Chính sách bảo vệ dữ liệu cá nhân</a>
          </div>
          <button type="submit" className="button button-primary" disabled={!enabled || pending}>{pending ? 'Đang gửi…' : 'Gửi thông tin, nhận tư vấn'}</button>
        </fieldset>
        <p id="consultation-feedback" role="status" className="consultation-status" data-state={feedback?.kind}>{feedback?.message}</p>
        <p className="consultation-zalo">Muốn nhắn tin? <a href={consultationZalo}>Nhắn Zalo {consultationZaloLabel}</a></p>
      </form>
      <dialog ref={successDialog} className="consultation-success-dialog" aria-labelledby="consultation-success-title" aria-describedby="consultation-success-message">
        <span className="consultation-success-icon" aria-hidden="true">✓</span>
        <h3 id="consultation-success-title">Gửi thông tin thành công!</h3>
        <p id="consultation-success-message">{isLeadMock
          ? 'Đây là lượt gửi thử. Thông tin chưa được gửi đến PPS Vietnam.'
          : 'PPS Vietnam đã nhận được đăng ký và sẽ liên hệ để tư vấn cho bạn.'}</p>
        <form method="dialog">
          <button type="submit" className="button" autoFocus>Đóng</button>
        </form>
      </dialog>
    </section>
  )
}
import { consultationZalo, consultationZaloLabel } from './ContactLinks'
