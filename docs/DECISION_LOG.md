# Quyết định

- Vite + React + TypeScript, CSS thuần. Workspace trống và nhu cầu một landing page tĩnh với demo tương tác, có adapter HTTP độc lập. Dùng tiền kết xuất HTML để hỗ trợ nội dung cốt lõi khi JavaScript tắt.
- Thiết kế bằng component thật. Nét cọ CSS và đồ họa biên tập dùng để tạo nhịp thị giác trong khi chờ ảnh thật.
- Chỉ bật tài sản, CTA và tích hợp đủ dữ liệu để phát hành. Bản preview có chú thích phần dữ liệu thiếu.
- Không tạo Git repository hoặc deploy production trong workspace chưa có hạ tầng và phê duyệt.
- Hero dùng minh họa chữ bằng CSS và hồ sơ dùng monogram do chưa có ảnh đã duyệt. Bản review có noindex khi thiếu origin. Nhãn dự kiến của Essence và Expand chỉ phù hợp cho vòng duyệt.
- Không bật m1/m2 khi chưa xác nhận hành vi thực tế. URL m2 còn chờ xác nhận về chuyên môn. Analytics vắng cấu hình nên chưa cài.
- Form SSR khóa trường cho tới khi React khởi tạo, tránh gửi dữ liệu bằng submit mặc định khi JavaScript tắt. CTA nội bộ giữ UTM khi thêm nguồn phương pháp.
