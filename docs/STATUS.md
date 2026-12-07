# ESCAPE — Tiến độ

| Pha | Trạng thái | Kết quả, bằng chứng và việc còn lại |
|---|---|---|
| P0 Setup/Audit | Xong | Đọc 3 tài liệu và xem UI_REFERENCE. Workspace chỉ có tài liệu, không có Git hay baseline. Xem AUDIT và IMPLEMENTATION_TASKS. |
| P1 Nội dung | Xong cho preview | CONTENT_REVIEW, ASSET_REGISTER và src/methods.ts. Essence và minh họa Holiday của Expand chờ duyệt. |
| P2 UI/UX | Có bản review | DESIGN và screenshots 1440/390. Hero dùng minh họa chữ khi chưa có ảnh hai thầy. Chờ PO xác nhận phương án hình ảnh cho production. |
| P3 Foundation | Xong | React/TS/Vite và tokens, semantic HTML, responsive, header, footer, sticky rail và tiền kết xuất. Build/typecheck qua. |
| P4 Sections | Xong cho preview | Hero, giới thiệu, bảy khối, hồ sơ, FAQ, CTA. Stories preview thông báo chờ minh chứng. Carousel và video chờ nội dung đã cấp quyền. |
| P5 Tương tác | Xong cho demo | 7 demo, reset, reduced motion, keyboard và menu touch đã kiểm tra. Audio/video chờ tài sản. |
| P6 Tích hợp | Có adapter | INTEGRATION, .env.example, mock dev và khóa submit production. Chưa xác minh được m1/m2; chờ endpoint, liên hệ, policy, origin và quy trình consent. |
| P7 QA | Qua các ca kiểm thử local | QA_REPORT ghi kết quả và các gate còn mở. |
| P8 Phát hành | Gói review sẵn sàng | dist và ESCAPE-review.zip. README và RELEASE_CHECKLIST có smoke test và rollback. Chờ dữ liệu thật, staging và phê duyệt production. |

Các quyết định kỹ thuật nằm trong DECISION_LOG. Tài liệu nguồn giữ nguyên. Nội dung, demo và tích hợp được giao cho ba subagent theo file ownership. Orchestrator tích hợp, build và chạy QA.

01/12/2026 — Đã chỉnh bố cục hero, tổng quan, 7 khối học, FAQ, hồ sơ và CTA theo các panel của UI_REFERENCE. Build và test đầu ra qua. Kiểm tra Chrome 360/390/768/1024/1440/1920 qua luồng CTA đến demo, reset, CTA tư vấn, form khóa và tràn ngang. Ảnh mới tại screenshots/escape-1440.png và screenshots/escape-390.png. Chưa nghiệm thu mức độ tương đồng với PO. Thiếu ảnh riêng, minh chứng và video của các panel 03–10.

01/12/2026 — Đã dùng ImageGen để tạo 7 chân dung minh họa dựa trên ảnh thầy Phúc. Ảnh WebP trong suốt được tải lười trong từng khối và có nhãn minh họa AI. Build, TypeScript và hai ca test đầu ra qua. Chrome ở 390 và 1440 px tải đủ 7 ảnh, không tràn ngang và demo Articulate vẫn hoạt động. Bộ ảnh xem tại screenshots/method-portraits.jpg.

01/12/2026 — Hero đổi sang hai vòng chữ lồng nhau dựng bằng SVG, dùng hai chân dung WebP rời khớp ảnh tham chiếu. Chrome qua kiểm tra tại 390/768/1440/1920 px. Build và hai test đầu ra qua.

01/12/2026 — Thêm khối 5 chia sẻ học viên ngay dưới tổng quan ESCAPE. Dữ liệu lấy từ FEEDBACK_HOC_VIEN.md do PO cung cấp. Hai chia sẻ của học viên THCS được diễn giải và ẩn danh trong khi chờ quyền công bố. Nguồn chưa có thông tin cách học viên tìm đến PPS, lộ trình riêng theo ESCAPE hoặc link video. Kiểm tra 5 lựa chọn bằng bàn phím, tải ảnh và chống tràn ngang ở 390/1440 px. Build và test đều qua.

Đã nhận xác nhận công khai hai hồ sơ học viên THCS từ Product Owner. Hai hồ sơ và ảnh đã được chuyển vào dữ liệu công khai trên trang. Thư mục xem thử local vẫn được bỏ qua trong Git.

## 02/12/2026 — Marketing & UI/UX Redesign V2

- Nhánh `feat/escape-marketing-redesign-v2` kế thừa việc bỏ khối câu hỏi thử nghiệm và khôi phục CTA tư vấn.
- Phase 0–2 đã hoàn thành audit source và đối chiếu `UI_REFERENCE.png`. Xem [Marketing Audit](archive/MARKETING_AUDIT.md), [UX Redesign V2](archive/UX_REDESIGN_V2.md) và [Design System V2](reference/DESIGN_SYSTEM_V2.md).
- Phase 3 dùng lại ảnh hai thầy mặc vest và nhãn tên phía trên theo phản hồi Product Owner, cùng vòng chữ chuyển động và quỹ đạo ánh sáng. Hero có CTA tư vấn, CTA trải nghiệm và điều hướng sáu nguyên tắc. Sáu khó khăn dẫn tới từng ví dụ hiện có.
- Build và bốn bài test đầu ra đạt. Chrome qua kiểm tra ở 320, 390, 768 và 1440 px về tràn ngang, đích liên kết, điều hướng bàn phím, tải chân dung và giảm chuyển động. Đã kiểm tra vòng chữ chạy ở chế độ chuyển động mặc định. [Ảnh duyệt](screenshots/redesign-v2/).
- Chờ Product Owner duyệt Hero và Pain Points trước Phase 4. Bản duyệt chạy local. Kiểm tra Vercel, M1 và M2 từ môi trường hiện tại chưa nhận phản hồi. Còn chờ xác nhận Essence → M2, thông tin kinh nghiệm giảng dạy, API lead và URL chính sách bảo mật, hệ thống tracking và bằng chứng điểm số để hoàn thiện các phase sau.

### Interactive Chapter Slider

- Đã bổ sung sáu chương theo thứ tự ESCAPE ngay sau phần triết lý, với hai nhánh của Connect và liên kết tới nội dung chuyên sâu, ví dụ tương ứng.
- Motion chuyển cảnh theo hướng trong 500 ms, có chỉ báo dùng chung, đổi màu nền và vẽ nét SVG. Tính năng chuyển động tải trong chunk riêng. Mỗi lần chỉ gắn trải nghiệm của chương hiện tại và chương đang thoát. Sáu minh họa chỉ dùng trạng thái React, CSS và SVG nhẹ.
- Điều khiển trực tiếp, nút chương trước/tiếp, phím mũi tên/Home/End, vuốt ngang và hỗ trợ giảm chuyển động. Waveform và kết quả Push là minh họa.
- Preview local tại `/#escape-chapters`. Đã kiểm thử các chương và hai nhánh Connect trên Chromium ở 320, 390, 768 và 1440 px, gồm vuốt trên viewport 390 px, focus bàn phím và điều hướng CTA.
- Theo duyệt của Product Owner, đưa nội dung chuyên sâu vào từng chương. Bên trái là chân dung, nỗi đau, nguyên nhân và giải pháp. Bên phải dùng demo đầy đủ tại chỗ. Quy trình và giá trị nằm trong mục mở rộng. Các liên kết cũ mở đúng chương hoặc đúng ví dụ, kể cả nhánh Nghe kết nối. Đã kiểm tra lại bốn kích thước, điều hướng và nguồn CTA; build và 4 bài test đạt.
- Sau khi xem bản thử, Product Owner chọn lại slider gọn, thêm ảnh minh họa riêng cho từng slide và đưa nội dung chuyên sâu xuống dưới. Hai nhánh Connect đổi ảnh và đích liên kết theo lựa chọn. Kiểm tra ảnh, điều hướng và chiều rộng tại 320, 390, 768 và 1440 px đều đạt. Build và 4 bài test đạt.
- Theo phản hồi mới, dùng “Thử sáu nguyên tắc ESCAPE” thay cho dãy khối riêng. Giữ demo tương tác và quy trình trong từng chương. Các đường dẫn cũ theo phương pháp và ví dụ mở đúng chương trong slider.

### Bản cập nhật main

- Product Owner yêu cầu commit và cập nhật `main` với bản hiện tại. Bản này gồm slider ESCAPE, carousel kết quả, khối Hai thầy và form tư vấn theo bố cục mới.
- Build và 4 bài kiểm thử đạt. Form đã qua lượt thử với API mô phỏng. Gửi đăng ký thật cần cấu hình endpoint và URL chính sách bảo mật theo [hướng dẫn tích hợp](INTEGRATION.md).

### Trải nghiệm sáu nguyên tắc theo luồng cuộn

- Hiển thị cả sáu nguyên tắc theo thứ tự ESCAPE trong HTML. Trên desktop, khối sau trượt đè lên khối trước. Khối dài bắt đầu ghim sau khi cuộn đến cuối nội dung. Mobile và chế độ giảm chuyển động hiển thị theo luồng dọc.
- Giữ bài thử, hai nhánh Connect, các liên kết theo nguyên tắc và nguồn đăng ký tư vấn. Build và 4 bài kiểm thử đầu ra đạt.
