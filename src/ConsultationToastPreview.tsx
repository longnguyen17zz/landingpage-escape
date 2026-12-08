import { useEffect, useState } from 'react'
import './consultation-toast-preview.css'

const visibleMs = 4000
const minGapMs = 7000
const maxGapMs = 15000
const initialDelayMs = 5000

const registrations = [
  { name: 'Nguyễn Hoài An', minutes: 2 },
  { name: 'Trần Minh Khang', minutes: 4 },
  { name: 'Lê Hà My', minutes: 7 },
  { name: 'Phạm Gia Bảo', minutes: 9 },
  { name: 'Võ Thanh Thảo', minutes: 12 },
  { name: 'Đặng Tuấn Kiệt', minutes: 15 },
  { name: 'Bùi Ngọc Hân', minutes: 18 },
  { name: 'Đỗ Quang Huy', minutes: 21 },
  { name: 'Hồ Phương Linh', minutes: 25 },
  { name: 'Ngô Nhật Nam', minutes: 28 },
  { name: 'Dương Khánh Vy', minutes: 31 },
  { name: 'Lý Anh Duy', minutes: 34 },
  { name: 'Phan Yến Nhi', minutes: 36 },
  { name: 'Mai Quốc Đạt', minutes: 39 },
  { name: 'Trịnh Bảo Ngọc', minutes: 42 },
  { name: 'Tạ Đức Anh', minutes: 46 },
  { name: 'Cao Thùy Dương', minutes: 50 },
  { name: 'Vũ Hải Đăng', minutes: 55 },
]

export default function ConsultationToastPreview() {
  const [registration, setRegistration] = useState<(typeof registrations)[number] | null>(null)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    if (dismissed) return
    let index = 0
    let nextToast: number
    function showNext() {
      if (!document.hidden && !document.querySelector('dialog[open]')) {
        setRegistration(registrations[index++])
      }
      if (index < registrations.length) {
        const gap = minGapMs + Math.random() * (maxGapMs - minGapMs)
        nextToast = window.setTimeout(showNext, visibleMs + gap)
      }
    }
    nextToast = window.setTimeout(showNext, initialDelayMs)
    return () => window.clearTimeout(nextToast)
  }, [dismissed])

  useEffect(() => {
    if (registration === null) return
    const hide = window.setTimeout(() => setRegistration(null), visibleMs)
    return () => window.clearTimeout(hide)
  }, [registration])

  if (registration === null || dismissed) return null
  const maskedName = registration.name.split(' ').map(part => part.slice(0, 1) + '***').join(' ')
  return <aside className="consultation-toast-preview" key={registration.name} aria-label="Thông báo đăng ký mô phỏng">
    <span className="consultation-toast-check" aria-hidden="true">✓</span>
    <div>
      <small>PPS Việt Nam · {registration.minutes} phút trước</small>
      <strong>Vừa đăng ký tư vấn!</strong>
      <span>{maskedName}</span>
    </div>
    <button type="button" aria-label="Tắt thông báo mô phỏng" onClick={() => setDismissed(true)}>×</button>
    <span className="consultation-toast-timer" aria-hidden="true" style={{ animationDuration: `${visibleMs}ms` }} />
  </aside>
}
