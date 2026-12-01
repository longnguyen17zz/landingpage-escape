# Checklist phát hành

| Gate | Điều kiện |
|---|---|
| Nội dung | Thầy duyệt Essence và minh họa Holiday cho Expand. PO xác nhận hồ sơ hai thầy, tài sản thật và consent công bố câu chuyện học viên. |
| Thiết kế | PO duyệt ảnh chụp 1440/390, đặc biệt bố cục hero hiện dùng minh họa chữ chờ chân dung. |
| Trải nghiệm | Xác minh HTTP, đích và hành vi m1/m2 bằng mạng truy cập được. PO xác nhận m2 liên hệ Essence trước khi bật. |
| Lead | Endpoint được cấp quyền, hợp đồng, validation server, chống spam, rate limit, idempotency, quyền riêng tư và đồng ý của người chưa thành niên đã được duyệt. Kiểm tra thành công/lỗi bằng dữ liệu mẫu trên staging. |
| Hạ tầng | PO cung cấp domain HTTPS, thông tin liên hệ thật và hosting. Cấu hình origin trước khi build ứng viên. |
| QA | Rà soát ảnh thật, kiểm tra browser ngoài Chromium, Lighthouse mobile và smoke test trên staging. Xử lý blocker/critical trước phát hành. |
| Production | PO phê duyệt bản build cuối và thời điểm phát hành. |

## Đóng gói, smoke test, rollback

1. Chạy npm ci, npm run build và npm test với env staging được duyệt. Lưu bản dist cùng phiên bản nguồn và cấu hình công khai.
2. Phục vụ dist tại staging. Kiểm tra HTTP 200, HTTPS, favicon, deep link, back/forward, demo, form, robots/sitemap, policy và liên hệ.
3. Khi có phê duyệt production, publish toàn bộ artifact theo phiên bản tại origin đích, sau đó lặp kiểm tra. Không in payload lead trong log.
4. Khi có lỗi, khôi phục đồng bộ HTML và asset của bản trước qua cơ chế rollback của hosting. Nếu lỗi ở lead, khóa form bằng bản build bỏ endpoint và kiểm tra lại.
