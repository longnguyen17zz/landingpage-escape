# ESCAPE — Deep Processing Method

Landing page tiếng Việt của **PPS Vietnam**, giúp người học khám phá và thực hành sáu nguyên tắc theo thứ tự **Essence → System → Connect → Articulate → Push → Expand**. Connect gồm hai nhánh Từ kết nối và Nghe kết nối, tạo thành bảy khối học có demo tương tác.

Dự án dùng React, TypeScript, Vite và CSS. Bản build tiền kết xuất nội dung chính và FAQ thành HTML để đọc được khi tắt JavaScript.

![Hero ESCAPE trên desktop](docs/screenshots/hero-1440.png)

## Chạy trên máy

Dùng Node.js 22 và npm. Sau khi tải mã nguồn hoặc clone repo, mở terminal trong thư mục dự án.

```sh
npm ci
npm run dev
```

Mở địa chỉ Vite in ra, thường là `http://localhost:5173`. Nếu PowerShell chặn chạy `npm.ps1`, dùng `npm.cmd` thay cho `npm`.

## Lệnh thường dùng

| Lệnh | Tác dụng |
|---|---|
| `npm run dev` | Chạy máy chủ phát triển có cập nhật khi sửa mã. |
| `npm run typecheck` | Kiểm tra TypeScript. |
| `npm run build` | Kiểm tra TypeScript, build và tiền kết xuất HTML vào `dist/`. |
| `npm test` | Kiểm tra HTML đã build. Chạy sau `npm run build`. |
| `npm run preview` | Xem bản build tại `http://localhost:4173` theo mặc định. |

Để chạy kiểm thử trình duyệt, khởi động `npm run preview`, cung cấp Playwright rồi chạy `node scripts/browser-check.mjs`. Script mặc định dùng Chromium và cổng 4173. Có thể đặt `ESCAPE_PLAYWRIGHT` để chỉ định module Playwright, `ESCAPE_BROWSER` để chỉ định trình duyệt hệ thống, `ESCAPE_PREVIEW` để đổi URL, `ESCAPE_AXE` để bật axe và `ESCAPE_MOCK_PREVIEW` để kiểm tra form mock.

## Cấu hình biểu mẫu và SEO

Có thể chạy bản mặc định ngay. Để đổi cấu hình phát triển, sao chép [`.env.example`](.env.example) thành `.env.local`, sửa giá trị cần dùng rồi khởi động lại Vite.

| Biến | Cách dùng |
|---|---|
| `VITE_LEAD_MOCK` | Đặt `true` để thử form bằng dữ liệu mẫu trong dev khi chưa cấu hình endpoint. |
| `VITE_LEAD_MOCK_RESULT` | `success` hoặc `error` để thử hai trạng thái của form mock. |
| `VITE_LEAD_ENDPOINT` | URL công khai của API nhận đăng ký tư vấn. |
| `VITE_PRIVACY_URL` | URL công khai của chính sách bảo mật. |
| `VITE_SITE_ORIGIN` | Origin HTTPS đã duyệt, không có đường dẫn. Nếu để trống, build có `VERCEL_ENV=production` dùng `https://landingpage-escape.vercel.app`. Các bản build còn lại dùng `noindex`. Khi có origin, build tạo canonical, Open Graph URL, robots.txt và sitemap.xml. |

Form mặc định khóa khi thiếu endpoint hoặc URL chính sách. Khi có tích hợp thật, form xác nhận thành công sau khi nhận HTTP 2xx và JSON `{"accepted":true}`. Các biến `VITE_*` có thể xuất hiện trong mã gửi tới trình duyệt, nên giữ khóa và thông tin đăng nhập ở máy chủ. [Hợp đồng API và điều kiện mở form](docs/INTEGRATION.md)

## Cập nhật nội dung

| Tệp | Nội dung |
|---|---|
| [CONTENT_SPEC.md](docs/reference/CONTENT_SPEC.md) | Nguồn nội dung chuyên môn. |
| [UI_REFERENCE.png](docs/reference/UI_REFERENCE.png) | Ảnh tham chiếu bố cục và phong cách. |
| [Tài liệu quá trình](docs/archive/) | Kế hoạch, chỉ thị điều phối, báo cáo marketing và đề xuất UX. |
| [src/methods.ts](src/methods.ts) | Nội dung bảy khối học. |
| [src/Demo.tsx](src/Demo.tsx) | Các demo tương tác. |
| [src/HeroPortrait.tsx](src/HeroPortrait.tsx) | Khung SVG và chân dung hai thầy ở hero. |
| [src/Consultation.tsx](src/Consultation.tsx) và [src/lead.ts](src/lead.ts) | Giao diện tư vấn, xác thực đầu vào và adapter API. |
| [Danh mục tài sản](docs/ASSET_REGISTER.md) | Nguồn ảnh, tài sản cần bổ sung và mô tả ảnh minh họa. |

## Phát hành

Sau khi các điều kiện phát hành được duyệt, cấu hình origin và biến môi trường cần thiết, chạy `npm run build`, `npm test` rồi kiểm tra bằng `npm run preview`. Đưa toàn bộ `dist/` lên máy chủ tĩnh HTTPS tại gốc domain và giữ bản phát hành trước để rollback. [Checklist phát hành](docs/RELEASE_CHECKLIST.md) · [Báo cáo QA](docs/QA_REPORT.md) · [Tiến độ dự án](docs/STATUS.md)
