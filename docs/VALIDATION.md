# Kiểm tra bản đầu — 10/12/2026

| Kiểm tra | Kết quả |
| --- | --- |
| `node scripts/check-report.mjs` | Đạt: 94 Markdown content files = 47 cặp VI/EN; 92 draft, 2 trang chủ được đưa vào bản build công bố |
| Cấu trúc Workshop | Đủ 22 trang mỗi ngôn ngữ, giữ owner/weight và ảnh từ khung nhóm |
| Tham chiếu ảnh trong content | 20 tham chiếu đều tìm thấy file; 11 ảnh PNG đã được xem trực quan, không thấy giá trị secret hiện rõ |
| Hugo draft build | Đạt với Hugo 0.134.3 extended, `--panicOnWarning`, baseURL `https://example.invalid/fcaj-workshop-report/` |
| Đường dẫn HTML đã build | Đạt: 101 file HTML, 7.661 liên kết/tài nguyên nội bộ được đối chiếu trên filesystem; không có link ra ngoài project base hoặc đích nội bộ thiếu trong phép kiểm |
| Hugo public build | Đạt với `--minify --panicOnWarning`, không bật buildDrafts |
| Ba repo nguồn | `git status --short` không có thay đổi sau khi tạo báo cáo |

Hugo được tải từ release chính thức, đối chiếu SHA-256 với manifest cùng release rồi chạy local. Binary/archive và công cụ kiểm tra tạm nằm trong `.tools/`, đã được `.gitignore` loại khỏi commit. Ví dụ nội dung/media của theme được lược khỏi bản sao; giữ theme runtime và LICENSE.

Đã sửa logo về trang chủ đúng ngôn ngữ, ảnh Markdown theo project base URL và trang 404 để không dùng đường dẫn ảnh tuyệt đối sai. Không kế thừa Google Analytics của template mẫu.

Chưa kiểm chứng GitHub Actions trên remote, chưa push/publish và chưa kiểm thử tài nguyên AWS. Phép kiểm HTML xác minh đường dẫn tồn tại, không thay cho kiểm thử giao diện trực quan trong trình duyệt hoặc kiểm tra fragment/URL bên ngoài. Nội dung kỹ thuật còn draft cần owner review và evidence như `EVIDENCE.md`.
