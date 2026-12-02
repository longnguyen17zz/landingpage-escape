# Hệ thiết kế ESCAPE V2

## Định hướng thị giác

Dùng `UI_REFERENCE.png` để tham chiếu bố cục poster, chữ viết tay, nét cọ vàng, chân dung cắt nền và vai trò minh họa của từng vùng. Hero đặt chữ và hình theo hai trục so le, với một cụm hình lớn làm trọng tâm. Pain Points chuyển từ không khí poster sang bố cục biên tập có ảnh biểu cảm, danh sách rõ ràng và liên kết tới bài luyện.

| Vai trò | Giá trị |
| --- | --- |
| Chữ và nhận diện | Navy `#10264B` |
| Hành động chính và nét cọ | Vàng `#FFD644` với chữ navy |
| Nhấn trang trí | Cam `#EE8427`, ưu tiên nét vẽ và chi tiết nhỏ |
| Các lớp nền | Xanh nhạt `#EDF6FF`, kem `#FFF8EF`, mint `#E8F4ED` |
| Nền đọc dài | Trắng hoặc nền pastel rất nhẹ, chữ tối |

- Dùng Sriracha cho headline thương hiệu và tiêu đề mang tính biên tập. Dùng Be Vietnam Pro cho nội dung, liên kết, nút và biểu mẫu. Chữ nội dung mặc định từ 16 px và ưu tiên dòng ngắn dễ đọc.
- Giữ nền thoáng, hạn chế khung bao quanh toàn section. Dùng nét cọ, đường vẽ và sticker để chỉ cấu trúc hoặc tạo nhấn cạnh chân dung. Ảnh concept được dùng làm tài liệu tham chiếu, giao diện dựng bằng HTML, CSS và component.
- Nút chính màu vàng với chữ navy. CTA trải nghiệm dùng cấp thị giác nhẹ hơn. Liên kết bài luyện có nhãn nêu rõ nguyên tắc và vùng chạm đủ lớn. Dùng viền focus dễ thấy, kiểm tra tương phản ở vùng giao nhau giữa chữ và ảnh.

## Bố cục theo kích thước

| Canvas | Hành vi |
| --- | --- |
| Desktop 1440 px | Hero chia hai cột, hook và CTA nằm ở vùng đọc trái, collage chiếm phần còn lại. Điều hướng sáu nguyên tắc nằm cùng một dải. |
| Tablet | Thu gọn khoảng trắng, giữ khoảng thở cho chân dung và chấp nhận điều hướng xuống hàng khi thiếu chiều rộng. |
| Mobile | Đặt thông điệp và CTA trước ảnh, để điều hướng wrap theo kích thước thật. Danh sách Pain Points đọc theo chiều dọc, giữ đích liên kết dễ thấy. |

## Chuyển động

- Quỹ đạo tạo chiều sâu bằng lớp sau và lớp trước chân dung. Chữ, khuôn mặt và CTA cần rõ ở mọi trạng thái.
- Đưa hoạt ảnh vào phần cho thấy hệ quả thao tác, như tương phản ngữ nghĩa, từ khóa được nối hoặc nhánh ý mở ra. Tránh đưa nhiều hiệu ứng tự chạy vào cùng một màn.
- Khi bật `prefers-reduced-motion`, dùng bố cục tĩnh và phản hồi tức thì. Thứ tự đọc, thao tác và thông tin vẫn đầy đủ.
