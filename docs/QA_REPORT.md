# Báo cáo QA

| Kiểm tra | Kết quả thực tế |
|---|---|
| Build và TypeScript | npm run build qua trên Node 22, Vite 6.4.6. JS nén gzip khoảng 79,77 kB, CSS 5 kB. |
| Test HTML tiền kết xuất | npm test, hai ca qua. Kiểm tra thứ tự bảy khối, ngôn ngữ trang, form bị khóa và không có dữ liệu học viên giả. |
| Chrome qua Playwright | 360/390/768/1024/1440/1920 px qua. Không tràn ngang hoặc lỗi console trong các luồng kiểm tra. |
| Tương tác | Enter cho Essence, lựa chọn System, hai nhánh Connect, Articulate, Push qua tới 55%, hai hướng Expand và reset. Menu mobile kiểm tra thao tác touch, FAQ, CTA và back navigation hoạt động. |
| Lead | Production mặc định khóa. Dev mock kiểm tra lỗi thiếu họ tên, submit thành công mô phỏng, reset và giữ UTM khi chọn phương pháp. Kiểm tra riêng adapter gồm mock lỗi, phản hồi server giả lập và 429. |
| Không JavaScript | HTML vẫn có 7 phương pháp. FAQ native vẫn mở được. |
| Accessibility | Axe không báo vi phạm ở 390 và 1440 trong các trạng thái đã đo. Bàn phím và reduced motion được kiểm tra ở phạm vi trên. |
| Lighthouse mobile | 13.4.1, Chrome headless, preview localhost với mobile mặc định. Performance 100, Accessibility 100, SEO 54. LCP 1,36 s, CLS 0, TBT 0 ms. Bản review có noindex và chưa sinh robots.txt cho domain. Chưa đạt gate SEO production. INP thực tế cần dữ liệu người dùng. |
| Tích hợp ngoài | m1/m2 không trả được mã HTTP từ môi trường kiểm thử. Endpoint thật và smoke test staging chưa có. |

Ảnh toàn trang [1440 px](screenshots/escape-1440.png) và [390 px](screenshots/escape-390.png). Ảnh hero [1440 px](screenshots/hero-1440.png) và [390 px](screenshots/hero-390.png).

Chưa nghiệm thu bằng ảnh, video, audio và minh chứng thật. Các mục này cùng phê duyệt nội dung và phát hành nằm trong RELEASE_CHECKLIST.

Edge 390 px qua smoke test deep link, demo Nghe kết nối và tràn ngang. Chưa kiểm tra Safari/WebKit và Firefox.
