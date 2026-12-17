---
title: "OmniInbox — Báo cáo đồ án AWS"
date: 2026-12-10
weight: 1
chapter: false
draft: false
---

# OmniInbox — Hộp thư chăm sóc khách hàng đa kênh

OmniInbox là đồ án thuộc chương trình AWS First Cloud AI Journey, xây dựng hộp thư hợp nhất cho cửa hàng trực tuyến có nhóm chăm sóc khách hàng nhỏ. Agent Portal hỗ trợ xem, phân công và trả lời hội thoại; Customer Simulator tạo dữ liệu thử cho các kênh mô phỏng.

**Phạm vi:** Telegram là kênh thật; Shopee, Zalo và WebChat là mô phỏng. Amazon Bedrock là phần mở rộng tùy chọn. Frontend sử dụng React/Vite; backend gồm Lambda, API Gateway, SQS và DynamoDB.

{{% notice info %}}
Đây là bản báo cáo đang viết, bắt đầu ngày 10/12/2026. Thiết kế và hành vi trong mã nguồn không thay thế kết quả kiểm thử AWS. Bản công bố chỉ hiển thị các trang đã review; chạy local với `--buildDrafts` để đọc toàn bộ khung.
{{% /notice %}}

## Hồ sơ người viết

Thông tin họ tên đầy đủ, trường/ngành/lớp, kỳ thực tập và ảnh cá nhân sẽ được bổ sung sau khi người viết xác nhận. Không sử dụng hồ sơ ví dụ của template.

## Bố cục báo cáo

1. **Worklog:** nhật ký 12 tuần có References và kết quả thật.
2. **Proposal:** bài toán, giải pháp, phạm vi, nguồn lực và chi phí.
3. **Blogs:** ba bài kỹ thuật đã đăng cùng liên kết.
4. **Events:** hoạt động thực sự tham gia và minh chứng.
5. **Workshop:** triển khai thủ công, kiểm thử, cost, clean-up, định hướng CDK.
6. **Tự đánh giá:** đóng góp cá nhân gắn với bằng chứng.
7. **Góp ý:** trải nghiệm và đề xuất của người viết.

{{% children /%}}
