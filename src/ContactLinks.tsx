import './contact-links.css'

export const consultationPhone = '0969532237'
export const consultationZalo = `https://zalo.me/${consultationPhone}`
export const consultationZaloLabel = consultationPhone.replace(/^(\d{4})(\d{3})(\d{3})$/, '$1 $2 $3')

export default function ContactLinks() {
  return (
    <nav className="contact-links" aria-label="Liên hệ PPS Vietnam">
      <a href={`tel:${consultationPhone}`} aria-label="Gọi tư vấn PPS" title="Gọi tư vấn PPS">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72l.55 2.81a2 2 0 0 1-.45 2.11L7.94 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45l2.81.55A2 2 0 0 1 22 16.92Z" />
        </svg>
      </a>
      <a href="https://m.me/ppsvietnam.edu.vn" aria-label="Nhắn Messenger cho PPS Vietnam" title="Nhắn Messenger cho PPS Vietnam">
        <svg className="contact-messenger-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path fillRule="evenodd" d="M12 1.5c-6 0-10.5 4.3-10.5 10.1 0 3 1.2 5.5 3.2 7.3v3.6l3.5-2a12 12 0 0 0 3.8.6c6 0 10.5-4.3 10.5-9.8S18 1.5 12 1.5zm-5.9 13 4.4-5.5 3.3 2.7 4.1-2.7-4.4 5.5-3.3-2.7-4.1 2.7z" />
        </svg>
      </a>
      <a href={consultationZalo} aria-label="Nhắn Zalo cho PPS" title="Nhắn Zalo cho PPS">Zalo</a>
    </nav>
  )
}
