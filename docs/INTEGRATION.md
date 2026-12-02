# P6 — Tích hợp trải nghiệm và tư vấn

## Liên kết trải nghiệm

- m1 là Từ kết nối theo CONTENT_SPEC. Trình duyệt tra cứu không tải được URL. `curl.exe` trả mã `000`, báo lỗi kết nối tới cổng 443. Giữ CTA tư vấn cho Từ kết nối. [Đích dự kiến m1](https://trainghiem.ppsvietnam.edu.vn/m1)
- m2 là Tám yếu tố ngữ pháp theo CONTENT_SPEC. Kết quả kiểm tra tương tự m1. PO cần xác nhận mối liên hệ với Essence trước khi bật CTA. [Đích dự kiến m2](https://trainghiem.ppsvietnam.edu.vn/m2)
- Mã `000` do curl trả khi không nhận được phản hồi HTTP. Tình trạng thực tế và hành vi hai trang còn chờ xác minh từ môi trường truy cập được.

## Biểu mẫu đăng ký

- Bản build mặc định khóa trường nhập và nút gửi, đồng thời hiển thị trạng thái chưa mở.
- Muốn thử tại máy phát triển, đặt `VITE_LEAD_MOCK=true` trong `.env.local`, chạy dev server rồi điền dữ liệu mẫu. Mặc định mô phỏng thành công. Đặt thêm `VITE_LEAD_MOCK_RESULT=error` để thử trạng thái lỗi và gửi lại. Dữ liệu mô phỏng nằm trong phiên trên trình duyệt.
- Muốn kích hoạt khi phát hành, cung cấp `VITE_LEAD_ENDPOINT` và `VITE_PRIVACY_URL` sau khi PO duyệt quy trình xử lý dữ liệu. Các giá trị này là URL công khai. Giữ khóa và thông tin đăng nhập ở máy chủ.
- Frontend gửi POST JSON gồm `name`, `phone`, `level`, `goal`, `calltime`, `consent`, `source`, `utm`, `timestamp`. Ba trường `level`, `goal`, `calltime` nhận chuỗi rỗng khi người dùng bỏ qua. Endpoint cần nhận các khóa mới `level`, `calltime` và không yêu cầu `role` hoặc `difficulties` của biểu mẫu cũ. Các khóa UTM được cho phép gồm `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`. Header `Idempotency-Key` và payload bao gồm timestamp giữ nguyên cho các lần thử lại cùng dữ liệu. Frontend xác nhận thành công khi máy chủ trả 2xx và JSON `{"accepted":true}`.
- Endpoint thật cần xác thực lại payload và consent, áp dụng chiến lược giới hạn tần suất và chống spam, lưu kết quả theo khóa idempotency và phản hồi 429 khi vượt giới hạn. Nếu khác origin, cấu hình CORS cho origin tin cậy và cho phép header `Idempotency-Key`. Hạn chế quyền truy cập bản ghi, kiểm duyệt chính sách riêng tư cho người chưa thành niên và tránh ghi PII trong log hoặc analytics.

## Gate phát hành

Chờ endpoint đã kiểm thử, chính sách bảo mật, quy trình đồng ý cho người chưa thành niên, địa chỉ liên hệ đã xác nhận và kết quả kiểm tra thực tế m1/m2. Kiểm thử adapter bằng Node đã qua các ca production mặc định khóa, chuẩn hóa dữ liệu, allowlist UTM, validate, mock thành công/lỗi, header idempotency, chấp nhận hoặc từ chối theo JSON của máy chủ, và HTTP 429. Kiểm thử trình duyệt ở giai đoạn QA của dự án.
