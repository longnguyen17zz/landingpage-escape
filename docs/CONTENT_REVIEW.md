# Rà soát nội dung ESCAPE

Nguồn nội dung là `CONTENT_SPEC.md`. Tham chiếu thị giác là `UI_REFERENCE.png`. Nội dung trang theo thứ tự từ Hero, Why ESCAPE, phương pháp, câu chuyện học viên, hai thầy, FAQ đến tư vấn. Điều hướng phương pháp hiển thị E S C A P E, với hai liên kết trong nhóm Connect.

| Khối | Trạng thái biên tập | Tiêu chí duyệt |
| --- | --- | --- |
| Hero và Why ESCAPE | Xác nhận theo tài liệu | Đúng định vị cho người Việt, diễn giải ảnh hưởng của phản xạ tiếng Việt với ví dụ “Tôi muốn gặp bố tôi”. |
| Essence | Đề xuất | Giữ hai câu về năm năm và hai ngữ cảnh. Thầy cần duyệt quy trình, timeline và phạm vi công bố. Mapping m2 cần PO xác nhận riêng. |
| System | Xác nhận theo tài liệu | Tầng câu dùng trọng âm I, LOVE, YOU. Tầng từ luyện phụ âm với IPA. Các tín hiệu trọng âm có thể đi kèm cử chỉ. Bỏ ước lượng “4 lần” khỏi copy để tránh hiểu như định luật. |
| Connect / Từ kết nối | Xác nhận theo tài liệu, m1 cần kiểm tra | Bốn yếu tố, sáu bước, đủ năm chip và câu mẫu. Các con số chỉ mô tả nhịp luyện theo tài liệu, không cam kết hiệu quả. |
| Connect / Nghe kết nối | Xác nhận theo tài liệu | Dự đoán top-down theo nhóm chủ đề. Câu Einstein chỉ minh họa dự đoán. |
| Articulate | Xác nhận theo tài liệu | Giải thích bằng tiếng Anh đã biết, đan xen truyện, tranh/cử chỉ, lượt giải thích và xác nhận của người nghe. |
| Push | Xác nhận theo tài liệu | Mức đạt riêng, phản hồi chỉ số đúng, hỗ trợ đúng vị trí sau 3–4 lần. Điểm phần trăm trong demo là mô phỏng. |
| Expand | Phương pháp xác nhận, demo đề xuất | Phân biệt hướng dọc trong cùng lớp và hướng ngang sang lớp tiếp theo. Thầy cần duyệt minh họa Holiday. |
| Câu chuyện học viên | Thiếu hồ sơ công bố | Cần 3–5 câu chuyện có bản gốc, ngày, phương pháp và đồng ý công bố. |
| Hai thầy | Vai trò xác nhận theo tài liệu, hồ sơ thiếu | Thầy Nguyễn Hữu Phúc nghiên cứu, xây dựng và giảng dạy ESCAPE, 20 năm giảng dạy theo PO. Riley là đối tác giảng dạy và nguyên giám khảo IELTS theo PO. Cần CV, ảnh và video đã duyệt. |
| FAQ và đăng ký | Câu hỏi xác nhận, hạ tầng thiếu | Trả lời theo nhóm đối tượng, mất gốc, IELTS, trải nghiệm, thời gian và tác giả. Chưa công bố học phí, lịch, hình thức, cam kết thời gian hoặc thứ tự học. |

`src/methods.ts` tách dữ liệu biên tập khỏi component. Mỗi mục có ID, chữ cái, tên, phụ đề, khó khăn, nguyên nhân, giải pháp, danh sách bước, ví dụ, giá trị và ghi chú khi cần. Hai nhánh Connect có ID riêng để phục vụ điều hướng, CTA và nguồn quan tâm.

Ưu tiên nội dung đã xác nhận khi hình mẫu và tài liệu khác nhau. Bố cục lấy cảm hứng từ hình nhưng dữ liệu học viên minh họa, chân dung, công thức nói bốn bước và giải thích Push dựa tốc độ trong hình không phải dữ liệu công bố. Tầm nhìn nghiên cứu, sách thực hành, app và bảo hộ chỉ là định hướng tương lai.
