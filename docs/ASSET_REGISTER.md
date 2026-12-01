# Danh mục tài sản và dữ liệu chờ bàn giao

| Hạng mục | Tình trạng | Cần từ PO | Xử lý trong preview |
| --- | --- | --- | --- |
| `UI_REFERENCE.png` | Đã duyệt về phong cách | Không cần duyệt lại nếu thiết kế giữ định hướng | Dùng để đối chiếu thiết kế. |
| Logo PPS Vietnam | Chưa thấy file logo tách riêng | Logo chính thức và hướng dẫn sử dụng | Dùng chữ PPS Vietnam. |
| Hai thầy | Thiếu file chân dung, CV, video | Ảnh gốc có quyền sử dụng, CV đã duyệt, video hoặc URL và ảnh poster | Dùng đồ họa trung tính và thông tin vai trò từ tài liệu. |
| Câu chuyện học viên | PO báo có hơn 10 feedback, chưa có hồ sơ | 3–5 hồ sơ có tên, ảnh, điểm, thời gian, trích dẫn nguyên văn, phương pháp và đồng ý công bố, video nếu có | Hiện tình trạng đang chờ hồ sơ, ưu tiên ẩn ở bản phát hành. |
| Audio System | Chưa có bản thu | Ba bản thu cùng câu nhấn I, LOVE, YOU đã duyệt | Minh họa trọng âm và ghi rõ nguồn mô phỏng. |
| Audio Nghe kết nối | Chưa có bản thu gốc | Audio và transcript có quyền sử dụng nếu muốn minh họa thêm | Minh họa bước dự đoán. |
| Liên kết m1 và m2 | Có URL do PO cung cấp | Xác nhận mapping m2 với Essence, kiểm tra đích trước bật | Mặc định giữ CTA tư vấn nếu chưa xác minh. |
| Liên hệ, privacy và domain | Chưa có thông tin xác nhận | Kênh liên hệ, nội dung privacy, quy định đồng ý cho trẻ vị thành niên, canonical domain | Mô tả trạng thái đang cấu hình, giữ ẩn dữ liệu chưa có. |
| Endpoint lead | Chưa có hợp đồng tích hợp | Endpoint, xác thực, môi trường thử, quy tắc lưu trữ và xử lý dữ liệu | Adapter dùng mô phỏng riêng ở dev. Production giữ trạng thái disabled khi chưa cấu hình. |

Khi nhận ảnh thật, ưu tiên WebP/AVIF, bổ sung kích thước ảnh, alt text và tối ưu tải theo vị trí. Lưu xác nhận quyền công bố cùng hồ sơ nguồn và chỉ bật dữ liệu đã duyệt ở bản phát hành.

## Bộ chân dung minh họa phương pháp

Tạo bằng ImageGen tích hợp từ ảnh tham chiếu thầy Phúc áo sơ mi trắng. Prompt chung yêu cầu giữ gương mặt, kiểu tóc và trang phục, dùng ánh sáng tự nhiên, khung chân dung ngang ngực hoặc ngang eo và nền alpha trong suốt. Mỗi tệp có một tư thế riêng.

| Tệp WebP | Cảnh trong prompt |
|---|---|
| essence | Suy nghĩ, mày hơi nhíu, đầu ngón tay ở dưới cằm, nhìn chếch lên. |
| system | Đeo tai nghe chụp tai, chăm chú lắng nghe, tay chạm nhẹ tai nghe. |
| connect-vocabulary | Mỉm cười khi nhận ra liên kết, chỉ lên phía bên phải. |
| connect-listening | Hơi nghiêng về trước với tai nghe, chờ nghe cụm từ tiếp theo. |
| articulate | Đang giải thích tự tin, một tay mở tự nhiên về phía người nghe. |
| push | Tập trung nghe lại, đeo tai nghe và nhìn xuống sổ tay. |
| expand | Chợt nảy ra ý tưởng, cầm bút và sổ, nhìn chếch lên. |

Lưu tại src/assets/methods. Trên trang, mỗi ảnh được ghi là minh họa AI.

Ảnh hero đôi mới nằm tại src/assets/teacher-duo-hero.webp. Prompt ImageGen dùng hai chân dung làm tham chiếu danh tính, thầy Phúc bên trái và thầy Riley bên phải, khung ngang eo, vest navy và sơ mi trắng, ánh sáng studio dịu, nền alpha trong suốt. Ảnh hiển thị với nhãn minh họa AI.
