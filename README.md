# ESCAPE — Deep Processing Method

Landing page một trang của PPS Vietnam. React, TypeScript, Vite và CSS. HTML production được tiền kết xuất để nội dung phương pháp và FAQ đọc được khi tắt JavaScript.

## Chạy trong workspace

Yêu cầu Node.js 22 và npm.

```sh
npm ci
npm run dev
```

Mở URL mà Vite in ra. Windows PowerShell có thể dùng `npm.cmd`. Chế độ dev hiển thị trạng thái chờ minh chứng cho mục kết quả học viên.

## Môi trường và kiểm tra

- `.env.example` liệt kê cấu hình. Biến `VITE_*` công khai trong bản build. Không đặt secrets trong các biến này.
- `VITE_LEAD_MOCK=true` chỉ bật ở dev. Giá trị `VITE_LEAD_MOCK_RESULT=error` mô phỏng lỗi. Khi chưa có endpoint và URL chính sách bảo mật, bản production khóa form.
- `VITE_SITE_ORIGIN` nhận origin HTTPS do PO phê duyệt. Khi có giá trị, build sinh canonical, og:url, robots.txt và sitemap.xml. Bản dùng để duyệt nội bộ mặc định có noindex.
- `npm run build` chạy TypeScript và xuất `dist/`. `npm test` kiểm tra HTML đã build. `npm run preview` phục vụ artifact theo cách gần production.
- Để chạy kiểm tra trình duyệt, cung cấp Playwright qua `ESCAPE_PLAYWRIGHT`, Chromium qua `ESCAPE_BROWSER` khi dùng trình duyệt hệ thống, và chạy `node scripts/browser-check.mjs` với preview ở cổng 4173. Có thể chỉ định axe-core qua `ESCAPE_AXE` và dev mock URL qua `ESCAPE_MOCK_PREVIEW`.

## Nội dung, tài sản và phát hành

Dữ liệu nguyên tắc nằm ở [src/methods.ts](src/methods.ts). Các demo nằm ở [src/Demo.tsx](src/Demo.tsx). Dùng tài sản đã được phép công bố từ [danh mục tài sản](docs/ASSET_REGISTER.md). Thêm ảnh WebP/AVIF có kích thước khai báo, mô tả phù hợp và lazy loading dưới hero. Audio/video cần phát theo thao tác người dùng và có phụ đề hoặc bản chép lời khi áp dụng.

Sau phê duyệt, đưa toàn bộ `dist/` lên máy chủ tĩnh phục vụ HTTPS tại root của domain đã duyệt. Triển khai đồng bộ HTML và các asset có hash, giữ bản trước để rollback. Dùng [checklist phát hành](docs/RELEASE_CHECKLIST.md) và [hợp đồng tích hợp lead](docs/INTEGRATION.md).
