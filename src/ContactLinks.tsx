import './contact-links.css'

export const consultationPhone = '0906262636'
export const consultationZalo = `https://zalo.me/${consultationPhone}`

export default function ContactLinks() {
  return (
    <nav className="contact-links" aria-label="Liên hệ PPS Vietnam">
      <a href={`tel:${consultationPhone}`} aria-label="Gọi tư vấn PPS" title="Gọi tư vấn PPS">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72l.55 2.81a2 2 0 0 1-.45 2.11L7.94 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45l2.81.55A2 2 0 0 1 22 16.92Z" />
        </svg>
      </a>
      <a href="#consultation" aria-label="Mở form tư vấn" title="Mở form tư vấn">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" />
        </svg>
      </a>
      <a href={consultationZalo} aria-label="Nhắn Zalo cho PPS" title="Nhắn Zalo cho PPS">Zalo</a>
    </nav>
  )
}
