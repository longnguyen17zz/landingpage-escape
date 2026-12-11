# P6 — Tích hợp trải nghiệm và tư vấn

## Liên kết trải nghiệm

- m1 là Từ kết nối theo CONTENT_SPEC. Trình duyệt tra cứu không tải được URL. `curl.exe` trả mã `000`, báo lỗi kết nối tới cổng 443. Giữ CTA tư vấn cho Từ kết nối. [Đích dự kiến m1](https://trainghiem.ppsvietnam.edu.vn/m1)
- m2 là Tám yếu tố ngữ pháp theo CONTENT_SPEC. Kết quả kiểm tra tương tự m1. PO cần xác nhận mối liên hệ với Essence trước khi bật CTA. [Đích dự kiến m2](https://trainghiem.ppsvietnam.edu.vn/m2)
- Mã `000` do curl trả khi không nhận được phản hồi HTTP. Tình trạng thực tế và hành vi hai trang còn chờ xác minh từ môi trường truy cập được.

## Biểu mẫu đăng ký

- Khi thiếu URL API hoặc URL chính sách, form hiển thị trạng thái chưa mở và khóa nút gửi.
- Muốn thử tại máy phát triển, đặt `VITE_LEAD_MOCK=true` trong `.env.local`, chạy dev server rồi điền dữ liệu mẫu. Mặc định mô phỏng thành công. Đặt thêm `VITE_LEAD_MOCK_RESULT=error` để thử trạng thái lỗi và gửi lại. Dữ liệu mô phỏng nằm trong phiên trên trình duyệt.
- Muốn kích hoạt khi phát hành, cung cấp `VITE_LEAD_ENDPOINT` và `VITE_PRIVACY_URL` sau khi PO duyệt quy trình xử lý dữ liệu. Các giá trị này là URL công khai. Giữ khóa và thông tin đăng nhập ở máy chủ.
- Frontend gửi POST JSON gồm `name`, `phone`, `level`, `goal`, `calltime`, `consent`, `source`, `utm`, `timestamp`. Ba trường `level`, `goal`, `calltime` nhận chuỗi rỗng khi người dùng bỏ qua. Endpoint cần nhận các khóa mới `level`, `calltime` và không yêu cầu `role` hoặc `difficulties` của biểu mẫu cũ. Các khóa UTM được cho phép gồm `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`. Header `Idempotency-Key` và payload bao gồm timestamp giữ nguyên cho các lần thử lại cùng dữ liệu. Frontend xác nhận thành công khi máy chủ trả 2xx và JSON `{"accepted":true}`.
- Endpoint thật cần xác thực lại payload và consent, áp dụng chiến lược giới hạn tần suất và chống spam, lưu kết quả theo khóa idempotency và phản hồi 429 khi vượt giới hạn. Nếu khác origin, cấu hình CORS cho origin tin cậy và cho phép header `Idempotency-Key`. Hạn chế quyền truy cập bản ghi, kiểm duyệt chính sách riêng tư cho người chưa thành niên và tránh ghi PII trong log hoặc analytics.

## Bàn giao cho đội phụ trách server

Frontend chỉ cần `VITE_LEAD_ENDPOINT` và `VITE_PRIVACY_URL` lúc build. Đội server có thể gắn route `POST /api/leads` vào hệ thống hiện có, lưu vào database của PPS và đồng bộ sang Google Sheet ở phía máy chủ. Dùng `VITE_LEAD_ENDPOINT=/api/leads` nếu trang và API cùng tên miền. Nếu phục vụ API ở tên miền khác, dùng URL đầy đủ và cấu hình CORS theo hợp đồng ở trên.

API trả HTTP `2xx` và `{"accepted":true}` sau khi database xác nhận đã lưu. Kiểm tra một lượt gửi mẫu đầu cuối trên môi trường bàn giao để xác nhận database, Google Sheet và UTM. Thông tin kết nối database và Google chỉ nằm trên server.

## Máy chủ đang chạy chính thức

`escape.ppsvietnam.edu.vn` không dùng `api/leads.js`. Đăng ký được nhận bởi worker `lead-backend` trong repo riêng của đội máy chủ: lưu SQLite trước, sau đó đồng bộ tab `Lead` của file Sheet quản lý lead. Máy chủ tự build trang này từ nhánh `main` bằng `deploy.sh escape`.

- Số điện thoại phải là số di động đầu 03, 05, 07, 08, 09. Frontend kiểm tra cùng quy tắc.
- `utm.pps_link` được gửi kèm để ghi đúng mã link chiến dịch.
- Phần Vercel và Supabase bên dưới chỉ dành cho bản thử.

## Bản triển khai riêng trên Vercel và Supabase

Các bước dưới đây áp dụng cho adapter mẫu trong `api/leads.js`, lịch chạy trong `vercel.json` và bảng trong `supabase/escape-leads.sql`. Đội server dùng hạ tầng riêng có thể chỉ lấy hợp đồng frontend ở trên và triển khai route tương ứng trên server của họ.

1. Chạy `supabase/escape-leads.sql` trong Supabase SQL Editor. Cấu hình `LEAD_SUPABASE_URL` và `LEAD_SUPABASE_SERVICE_ROLE_KEY` trong Vercel Production.
2. Chuẩn bị một tab riêng tên `ESCAPE Leads`, chừa sẵn số hàng phù hợp với chiến dịch. Giữ hàng 1 làm tiêu đề theo thứ tự Mã yêu cầu, Ngày nhận, Họ tên, Số điện thoại, Trình độ, Band mục tiêu, Giờ liên hệ, Nguồn, UTM, Đồng ý. Giữ nguyên thứ tự hàng trong tab ghi dữ liệu. Dùng một tab khác để sắp xếp hoặc làm báo cáo.
3. Bật Google Sheets API, tạo service account và cấp quyền chỉnh sửa file Sheet cho email của tài khoản đó. Cấu hình `LEAD_GOOGLE_CLIENT_EMAIL`, `LEAD_GOOGLE_PRIVATE_KEY`, `LEAD_GOOGLE_SHEET_ID` và `LEAD_GOOGLE_SHEET_TAB` nếu dùng tên tab khác. ID Google Sheet nằm giữa `/d/` và `/edit` trong đường dẫn.
4. Cấu hình một `CRON_SECRET` ngẫu nhiên trong Vercel Production để Vercel gọi API đồng bộ hằng ngày. Mỗi lượt xử lý tối đa 50 bản ghi đang chờ. Theo dõi `sheet_synced` nếu có bản ghi tồn đọng.
5. Cấu hình `VITE_LEAD_ENDPOINT=/api/leads` và `VITE_PRIVACY_URL` bằng URL chính sách PPS đã duyệt, rồi redeploy. Dùng endpoint cùng origin để form hoạt động trên tên miền đang phục vụ landing page.
6. Bật giới hạn tần suất cho `POST /api/leads` ở lớp bảo vệ của hosting trước khi mở form công khai. Adapter xử lý gửi lặp cùng mã yêu cầu, còn giới hạn tần suất được cấu hình ở hạ tầng.

API xác nhận sau khi đã lưu Supabase. Các lượt gửi lại cùng mã yêu cầu dùng chung bản ghi. Google Sheet ghi theo hàng gắn với ID database bằng chế độ RAW. Nếu Google Sheet lỗi, bản ghi vẫn nằm trong database và được thử đồng bộ lại theo lịch. Các biến thông tin đăng nhập chỉ được cấu hình ở máy chủ.

## Gate phát hành

Chờ endpoint đã kiểm thử, chính sách bảo mật, quy trình đồng ý cho người chưa thành niên, địa chỉ liên hệ đã xác nhận và kết quả kiểm tra thực tế m1/m2. Kiểm thử adapter bằng Node đã qua các ca production mặc định khóa, chuẩn hóa dữ liệu, allowlist UTM, validate, mock thành công/lỗi, header idempotency, chấp nhận hoặc từ chối theo JSON của máy chủ, và HTTP 429. Kiểm thử trình duyệt ở giai đoạn QA của dự án.
