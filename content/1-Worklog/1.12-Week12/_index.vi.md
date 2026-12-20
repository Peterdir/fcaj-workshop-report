---
title: "Worklog tuần 12"
date: 2026-12-18
weight: 12
chapter: false
draft: false
pre: " <b> 1.12. </b> "
---

## Mục tiêu tuần 12

**Thời gian:** 14/12/2026 – 18/12/2026

- Phối hợp cùng nhóm thực hiện kiểm thử tích hợp và bảo mật cuối kỳ trên Region Sydney (`ap-southeast-2`).
- Hoàn thiện toàn bộ báo cáo thực tập song ngữ trên Hugo (Worklog, Proposal, Blogs, Events, Workshop, Tự đánh giá, Góp ý), kiểm tra build và demo đồ án **OmniInbox**.

## Công việc triển khai trong tuần

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 – 3 | - Phối hợp nhóm chạy kiểm thử tích hợp và bảo mật tại Sydney (`ap-southeast-2`): kiểm tra ticket WebSocket (thiếu vé `401`, hợp lệ `PONG`, dùng lại/hết hạn `401`), Telegram webhook sai secret (`403`), kiểm tra biên CloudFront/WAF và luồng Telegram ↔ Portal thực tế<br>- Xác minh sửa lỗi và cập nhật lại bản build frontend khi có điều chỉnh | 14/12/2026 | 15/12/2026 | [Kiểm thử & Demo](../../5-workshop/4-testing-demo/) |
| 4 – 5 | - Rà soát cùng nhóm phần phân tích tối ưu chi phí và quy trình dọn dẹp tài nguyên thủ công<br>- Đồng bộ nội dung Workshop, ảnh minh chứng và file CSV vào repo Hugo cá nhân; hoàn thiện Worklog, Sự kiện, Blog, Tự đánh giá và Góp ý song ngữ VI/EN | 16/12/2026 | 17/12/2026 | [Tối ưu chi phí](../../5-workshop/5-cost-optimization/)<br>[Dọn dẹp tài nguyên](../../5-workshop/6-manual-cleanup/) |
| 6 | - Kiểm tra build Hugo, rà soát toàn bộ đường dẫn ảnh và file minh chứng, đẩy bản hoàn chỉnh lên GitHub và thực hiện demo đồ án **OmniInbox** | 18/12/2026 | 18/12/2026 | Repo & bản demo nhóm |

## Kết quả đạt được tuần 12

- Xác minh đạt các kịch bản bảo mật WebSocket, Telegram webhook, CloudFront/WAF và luồng gửi/nhận tin nhắn thực tế tại Sydney (`ap-southeast-2`).
- Hoàn thiện và đồng bộ đầy đủ báo cáo thực tập song ngữ trên Hugo, không lỗi build và không thiếu ảnh/tài liệu minh chứng.
- Hoàn thành buổi demo đồ án OmniInbox và sẵn sàng cho mốc nộp báo cáo cuối kỳ.
