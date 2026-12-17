# Kế hoạch tạo khung, viết và đưa báo cáo lên GitHub

Ngày lập: 10/12/2026. Phạm vi theo yêu cầu: tạo **local** tại `fcaj-workshop-report`, viết bản đầu và hướng dẫn push; chưa tạo repo hay xuất bản từ phiên làm việc này.

## 1. Các quyết định tổ chức

1. Giữ 7 phần của template FCAJ. Không đưa bài mẫu IoT, VPC Endpoint, thông tin Nguyễn Văn A hay worklog năm 2025 vào báo cáo OmniInbox.
2. Kế thừa nguyên cây Workshop 22 trang VI/EN tại `backend/docs/report`, cùng owner và ảnh đã có. Viết tiếp trong bản báo cáo độc lập này; không sửa code ứng dụng hoặc tài liệu nhóm ở hai repo nguồn.
3. Giữ ranh giới giữa thiết kế đã thống nhất, mã nguồn local, thao tác đã được ghi trong tài liệu và kết quả AWS đã kiểm thử. CDK/AI chưa có triển khai xác minh thì trình bày là kế hoạch.
4. Dùng Markdown cho bài viết, ảnh trong `static/images/5-Workshop/<mã-mục>/`. Ảnh dùng chung hai ngôn ngữ; đường dẫn được xử lý theo `baseURL` khi chạy ở GitHub project Pages.

## 2. Thứ tự thực hiện

| Chặng | Công việc | Điều kiện hoàn thành | Trạng thái |
| --- | --- | --- | --- |
| A | Đọc backend, frontend, template và khung nhóm | Có bản đối chiếu nguồn / cấu hình lệch | Đã làm; xem SOURCE_AUDIT |
| B | Tạo Hugo local, giữ 7 phần và Workshop 22 trang | Menu song ngữ, không lẫn bài mẫu | Đã tạo |
| C | Viết trang chủ, Proposal, giới thiệu, chuẩn bị, frontend, test, cost, cleanup | Nội dung có cơ sở nguồn và trạng thái minh chứng rõ | Đã có bản nháp |
| D | Hoàn thiện 5.3 theo cấu hình thực tế | Owner cung cấp ảnh, thông số, checksum/commit và kết quả | Đang thiếu bằng chứng ở nhiều mục |
| E | Điền hồ sơ, worklog, blog, events, đánh giá/góp ý | Người viết cung cấp thông tin và trải nghiệm cá nhân | Chờ dữ liệu cá nhân |
| F | Review VI/EN, ảnh, link, cost và demo | Không có TODO trong trang công bố; kết luận khớp bằng chứng | Chưa duyệt nội dung toàn bộ |
| G | Commit/push repo rỗng; tùy chọn bật Pages | Làm theo GITHUB.md, xem Actions thành công | Hướng dẫn đã chuẩn bị, chưa push |

Không ấn định số ngày hoàn thành khi chưa biết thời gian và đầu vào của từng thành viên. Có thể push các bản nháp để lưu lịch sử; `draft` chỉ kiểm soát website, không ẩn file trong repository công khai.

## 3. Phần đã bắt đầu viết

Proposal xác định bài toán, phạm vi, kiến trúc dự kiến, tiêu chí nghiệm thu, phân công và cách xử lý chi phí. Workshop đã có nội dung viết mới tại 5.1, 5.2, 5.3.5, 5.4.1–5.4.4, 5.5, 5.6 và định hướng 5.7. Các trang 5.3.4/5.3.6 giữ ghi nhận của Duy ngày 09/12; chưa biến các bước chờ tích hợp thành kết quả đạt.

## 4. Các đầu vào ưu tiên cần bổ sung

- **Môi trường:** xác nhận toàn bộ backend manual ở Sydney hay còn tài nguyên Singapore; ghi region từng tài nguyên trong ledger.
- **Kiến trúc:** nhận sơ đồ do nhóm tự vẽ và xác nhận CloudFront hai origin/WAF; đối chiếu origin guard trong đúng ZIP đang deploy.
- **Chi phí:** estimate Calculator theo Region đã chốt, ngày lập, giả định, URL/export, Billing trong kỳ demo. Không lấy số tiền từ bài mẫu.
- **Demo:** Telegram hai chiều, đăng nhập thật, ticket hợp lệ/dùng lại/hết hạn, reconnect, đồng bộ hai agent, retry/DLQ, p50/p95 và video.
- **Cá nhân:** họ tên đầy đủ, trường/lớp, kỳ thực tập, nhật ký 12 tuần, ba blog đã đăng và sự kiện thực sự tham gia.

## 5. Cách viết mỗi mục triển khai

Mục tiêu → đầu vào/dependency → từng bước Console hoặc lệnh đã dùng → cấu hình không bí mật → ảnh và giải thích → kết quả thực tế → lỗi/cách xử lý nếu có. Người phụ trách giữ hai bản VI/EN đồng bộ. Ghi commit của **gói đã deploy**, không mặc định commit đang có ở local chính là production.
