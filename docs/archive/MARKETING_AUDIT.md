# Marketing audit ESCAPE V2

## Phase 0 — Hiện trạng

| Hạng mục | Quan sát | Quyết định V2 |
| --- | --- | --- |
| Trang và triển khai | React/TypeScript, Vite, prerender HTML và bài kiểm thử output. Bản source có hero, giới thiệu, Student Stories, các phương pháp, hai thầy, FAQ và form. Kiểm tra bản Vercel qua trình duyệt tra cứu và curl không nhận được phản hồi HTTP từ môi trường này. | Dùng source local làm mốc kỹ thuật. So sánh hình ảnh bản deploy khi truy cập được. |
| Hero | Có thương hiệu ESCAPE, chân dung đôi dựng bằng AI, quỹ đạo có lớp che và CTA. Chưa có danh sách nguyên tắc ngay trong hero. | Tái sử dụng logic quỹ đạo, ưu tiên hai ảnh chân dung rời; làm rõ điều người học có thể thử và hành động tiếp theo. |
| Tài sản | Có UI_REFERENCE.png, font Sriracha và Be Vietnam Pro, hai ảnh chân dung rời WebP, bộ ảnh minh họa AI cho từng phương pháp và năm ảnh câu chuyện học viên. | Dùng component và ảnh rời, giữ nhãn minh họa cho ảnh tạo sinh. Rà quyền công bố với hồ sơ ảnh trước phát hành. |
| Nội dung phương pháp | methods.ts lưu dữ liệu chuyên môn. Demo.tsx đã có bảy demo cho sáu nguyên tắc, với hai nhánh Connect. | Giữ tên, thứ tự và nội dung đã xác nhận; đổi cách dẫn và bố cục theo từng trải nghiệm sau khi duyệt art direction. |
| Minh chứng | StudentStories.tsx có năm hồ sơ, ảnh và điểm cuối. Chưa thấy bảng điểm, link chứng cứ hoặc video trong dữ liệu đang dùng. UI gán chung 20–40 giờ; một số diễn giải gắn tăng band với thời lượng. | Tách kết quả và câu chuyện. Chỉ ghi đầu vào, số giờ, điểm và trích dẫn nguyên văn khi hồ sơ riêng xác nhận từng trường; kiểm duyệt liên kết bằng chứng và đồng ý công bố. |
| Hai thầy | CONTENT_SPEC và App.tsx cùng ghi 20 năm cho thầy Phúc. Chưa tìm được dấu vết “16+” trong source và tài liệu nội dung đã rà. Thầy Phúc là người nghiên cứu, xây dựng ESCAPE; thầy Riley tham gia giảng dạy. | Dùng thông tin vai trò trong preview. PO xác nhận cách ghi số năm và tài liệu tiểu sử trước công bố. |
| Form | Adapter có validation, trạng thái gửi, retry, kiểm tra phản hồi accepted và khóa chống gửi trùng. Production phụ thuộc VITE_LEAD_ENDPOINT và VITE_PRIVACY_URL. | Giữ gate và contract. Chờ endpoint thật, privacy và quy trình đồng ý cho nhóm học sinh; kiểm tra chống spam, idempotency và quyền truy cập bản ghi ở API. |
| Trải nghiệm bên ngoài | CONTENT_SPEC mô tả m1 là Từ kết nối và m2 là Tám yếu tố ngữ pháp. Web và curl không xác minh được hai đích trong môi trường này. | Dùng CTA trải nghiệm nội bộ ở mốc đầu. Xác minh URL, kiểm tra trải nghiệm đích và chờ PO duyệt mapping Essence → m2. |
| Tracking | Adapter giữ nguồn quan tâm và UTM cho payload lead. Chưa thấy tích hợp analytics trong source. | Chờ cấu hình hệ thống đo lường và schema sự kiện trước khi phát dữ liệu. |

Địa chỉ kiểm tra gồm [bản Vercel](https://landingpage-escape.vercel.app/), [m1](https://trainghiem.ppsvietnam.edu.vn/m1) và [m2](https://trainghiem.ppsvietnam.edu.vn/m2). Curl trả mã 000 cho cả ba địa chỉ, nghĩa là môi trường kiểm tra chưa nhận được phản hồi HTTP.

## Phase 1 — Hành trình chuyển đổi

| Giai đoạn | Điều người đọc cần thấy | Tín hiệu đo |
| --- | --- | --- |
| Attention | Hero gọi đúng tình huống học nhiều mà vẫn vướng khi dùng tiếng Anh. Nhìn thấy giá trị, hai thầy và hai lựa chọn “Đăng ký tư vấn” hoặc thử phương pháp. | Lượt nhấn CTA và trải nghiệm theo vị trí |
| Pain recognition | Chọn một trong sáu khó khăn theo ngôn ngữ người học, đi thẳng tới phần minh họa phù hợp. | Lượt chọn khó khăn và đích nguyên tắc |
| Awareness | Hiểu ESCAPE rèn những phản xạ cụ thể theo sáu nguyên tắc, mỗi nguyên tắc giải quyết một vướng mắc dễ nhận ra. | Lượt mở hoặc chuyển tới nguyên tắc |
| Proof | Kết quả và bằng chứng có thể đối chiếu khi hồ sơ cho phép công bố. | Lượt xem bằng chứng |
| Experience | Tự thao tác demo và hiểu sự khác biệt qua phản hồi ngay tại chỗ. | Lượt bắt đầu demo và hành động chính trong demo |
| Trust | Câu chuyện học viên, vai trò hai thầy và FAQ giải đáp điều cần biết trước tư vấn. | Lượt mở câu chuyện hoặc FAQ |
| Conversion | CTA đưa đến biểu mẫu theo ngữ cảnh; người dùng nhận phản hồi chính xác từ hệ thống. | Bắt đầu form và lead đã được API chấp nhận |

Khi có hệ thống tracking, ưu tiên cta_click, experience_click, form_start và form_success. Dùng vị trí, ID nguyên tắc và nguồn chiến dịch làm thuộc tính được phép. form_start ghi một lần khi người dùng thực sự tương tác với form; form_success ghi sau phản hồi accepted. Dữ liệu cá nhân nằm trong kênh tiếp nhận lead, tách khỏi sự kiện analytics. Chỉ số chính là tỷ lệ phiên tạo lead được API chấp nhận; hiện chưa có số liệu để đánh giá tác động của V2.

Mốc duyệt đầu tiên gồm hero và Pain Points trên desktop, tablet và mobile. Phần còn lại tiếp tục dùng các component hiện hữu trong preview đến khi PO duyệt hướng hình ảnh.
