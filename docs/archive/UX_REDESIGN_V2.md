# Thiết kế trải nghiệm ESCAPE V2

## Điểm kiểm duyệt đầu tiên

Hero và Pain Points là hai phần dùng để duyệt Art Direction. Bản xem trước desktop 1440 px, tablet và mobile cần cho thấy chân dung, phân cấp chữ, nút chính, nút trải nghiệm và cách chuyển từ vấn đề sang bài luyện. Sau khi Product Owner duyệt, áp dụng hướng thiết kế cho các phần còn lại.

## Hành trình trên landing page

| Phần | Người xem cần thấy gì | Hành động tiếp theo |
| --- | --- | --- |
| Hero | Một vấn đề quen thuộc, ESCAPE của PPS Vietnam và hai người trực tiếp đồng hành. | Đăng ký tư vấn nếu đã có nhu cầu, hoặc xem cách ESCAPE xử lý một khó khăn. |
| Pain Points | Sáu chỗ vướng diễn đạt theo tình huống học thực tế. | Chọn điểm vướng để đến đúng nguyên tắc. |
| Why ESCAPE | Chỗ vướng khác nhau cần cách luyện khác nhau. | Xem cách sáu nguyên tắc phối hợp. |
| Kết quả kiểm chứng | Kết quả và bảng điểm đã được phép công khai, có nguồn nếu sẵn có. | Xem từng kết quả theo nhịp riêng bằng điều khiển carousel. |
| Sáu nguyên tắc | Bảy trải nghiệm minh họa do Connect có hai nhánh. | Thử một thao tác và xem ngay điều mình vừa thay đổi. |
| Câu chuyện học viên | Trước khi học, bước chuyển và kết quả. | Xem nội dung nguyên văn hoặc video khi có tài liệu được duyệt. |
| Hai thầy | Vai trò nghiên cứu và giảng dạy của hai thầy. | Xem ai sẽ đồng hành và nội dung chuyên môn đã xác minh. |
| FAQ, CTA, tư vấn và footer | Điều kiện tham gia, thông tin cần gửi và cách PPS liên hệ. | Gửi yêu cầu tư vấn khi tích hợp nhận lead hoạt động. |

## Hai phần đầu

- Hero dùng câu hỏi làm điểm vào, dòng định vị ngắn gắn với giá trị học và tên đầy đủ ESCAPE — Deep Processing Method. Đặt chân dung riêng của hai thầy trong cùng một bố cục, dùng quỹ đạo làm đường dẫn mắt. Hai CTA nằm ngay sau lời hứa, theo sau là điều hướng sáu nguyên tắc đúng thứ tự.
- Pain Points dùng một bố cục biên tập chung với ảnh biểu cảm và sáu liên kết. Đề xuất ánh xạ sau theo bài minh họa đang có.

| Khó khăn | Điểm đến |
| --- | --- |
| Học từ mãi không nhớ | Connect — Từ kết nối |
| Nghe mà vẫn không hiểu | System |
| Biết ngữ pháp nhưng khó dùng | Essence |
| Ngại giao tiếp | Articulate |
| Nói và viết thiếu ý | Expand |
| Luyện tập nhưng chưa đạt mục tiêu | Push |

## Thiết kế phần chuyên môn sau khi duyệt

Mỗi phần mở bằng nỗi đau, nguyên nhân và giải pháp. Đặt demo tiếp theo, rồi đến quy trình, giá trị dự kiến và CTA theo ngữ cảnh. Giữ các nội dung chuyên môn đã xác nhận trong `CONTENT_SPEC.md` và ưu tiên dùng lại `src/methods.ts` cùng `src/Demo.tsx`. Tách lớp đọc nhanh khỏi chi tiết bằng bố cục và nhãn rõ ràng.

| Trải nghiệm | Bố cục và phản hồi |
| --- | --- |
| Essence | Hai câu cạnh nhau. Đổi lựa chọn để thấy khác biệt về nghĩa trên timeline. |
| System | Waveform theo câu, trọng âm và phụ âm được đánh dấu theo từng thao tác. |
| Connect — Từ kết nối | Từ khóa và mối nối mở dần thành câu chuyện ngắn. |
| Connect — Nghe kết nối | Chọn dự đoán trước, nghe thử rồi đối chiếu phần thông tin còn thiếu. |
| Articulate | Từng bước dựng lời giải thích, từ ý chính đến ví dụ và kết luận. |
| Push | Mục tiêu luyện, phản hồi sau lần thử và gợi ý khi cần thử lại. |
| Expand | Bản đồ ý thể hiện hai cách phát triển nội dung theo chiều rộng và chiều sâu. |

## Điều kiện nghiệm thu

- Kiểm chứng các liên kết đích, mọi thao tác demo, tương tác bàn phím và thứ tự focus. Nội dung chính phải đọc được khi giảm chuyển động.
- Kết quả và câu chuyện chỉ sử dụng dữ liệu được duyệt. Một kết quả cá nhân không làm cơ sở suy ra cam kết tăng band.
- Xác nhận Essence và M2 với Product Owner trước khi gắn CTA công khai. Giữ điều kiện bật form khi có API thật và chính sách phù hợp. Chỉ xác nhận thành công khi máy chủ trả về kết quả thành công.
- Đo CTA click, experience click, form start và form success nếu PPS cung cấp hệ thống tracking. Payload đo lường tránh chứa tên, số điện thoại, email và nội dung biểu mẫu.
