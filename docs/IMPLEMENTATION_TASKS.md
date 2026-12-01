# Công việc triển khai

| Pha | Owner | Phụ thuộc | Nghiệm thu |
|---|---|---|---|
| P0 | Orchestrator | Tài liệu, workspace | Audit, stack và baseline, không sửa tài liệu gốc |
| P1 | Content | P0 | Claim register, nội dung có thứ tự, phân biệt provisional |
| P2 | Orchestrator | UI_REFERENCE | Bố cục 1440 và 390; hình chụp; PO duyệt nếu lệch đáng kể |
| P3–P4 | Orchestrator, Content | P1–P2 | Foundation, 7 khối, responsive, build/typecheck |
| P5 | Demos, Orchestrator | P1, P3 | Demo và điều hướng bàn phím, reset, reduced motion |
| P6 | Integration | P3, thông tin PO | Link chỉ bật sau xác minh; trạng thái form thành công/lỗi/khóa |
| P7 | Orchestrator | P3–P6 | Test, screenshot, a11y, hiệu năng; ghi rõ giới hạn |
| P8 | Orchestrator | P7, PO | Artifact, hướng dẫn, rollback; production cần PO duyệt |
