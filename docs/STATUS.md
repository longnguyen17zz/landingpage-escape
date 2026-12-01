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
