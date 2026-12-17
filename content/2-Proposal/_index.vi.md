---
title: "Đề xuất dự án OmniInbox"
date: 2026-12-10
weight: 2
chapter: false
draft: true
pre: " <b> 2. </b> "
---

# OmniInbox — Hệ thống CSKH đa kênh trên AWS

## 1. Tóm tắt và bài toán

Cửa hàng nhỏ nhận tin từ nhiều nền tảng thường phải chuyển ứng dụng để đọc và trả lời khách. Với nhóm khoảng hai nhân viên, việc thiếu danh sách hội thoại chung dễ tạo tin bị bỏ sót, phản hồi trùng và khó theo dõi trách nhiệm. OmniInbox đề xuất một Agent Portal hợp nhất, đồng bộ thời gian thực và có phân công hội thoại.

## 2. Mục tiêu và phạm vi

Xây dựng luồng nhận tin, lưu lịch sử, phân công, phản hồi và theo dõi trạng thái trên kiến trúc Serverless. Telegram là kênh tích hợp thật. Shopee, Zalo và WebChat được mô phỏng để minh họa chuẩn hóa đa kênh; không tuyên bố đã tích hợp API của ba nền tảng này. Workload 2 nhân viên / 6.000 tin mỗi tháng là giả định của kế hoạch v3, chưa phải lưu lượng đã đo.

AI gợi ý câu trả lời qua Amazon Bedrock là tùy chọn, độc lập với tiêu chí hoàn thành luồng lõi. Tái tạo bằng CDK được thực hiện sau baseline thủ công và trong môi trường riêng.

## 3. Giải pháp và kiến trúc dự kiến

| Nhóm | Thành phần | Trách nhiệm |
| --- | --- | --- |
| Giao diện | React 19, Vite 6, Tailwind 4 | Agent Portal và Customer Simulator |
| Edge | S3 private/OAC, CloudFront, WAF Global | Phân phối web; REST/webhook qua behavior riêng không cache |
| Xác thực | Cognito | Đăng nhập nhân viên, authorizer cho REST bảo vệ |
| Inbound | API Gateway, ingest Lambda, SQS/DLQ, normalizer | Nhận webhook, tách xử lý, chống trùng, chuẩn hóa |
| Lưu trữ | 4 bảng DynamoDB | Hội thoại, tin, idempotency/ticket, connection |
| Realtime/outbound | WS API, WS handler, API handler, outbound Lambda | Cấp vé, push event, phân công, gửi Telegram |
| Vận hành | SSM, IAM, CloudWatch/SNS, CloudTrail | Bí mật, phân quyền, log/cảnh báo và dấu vết quản trị |

Trình duyệt gọi Cognito và WebSocket trực tiếp. CloudFront hai origin và WAF là thiết kế trong guide v3; origin guard cần được xác minh trong mã đang deploy. Bản ghi manual của Duy ngày 09/12 dùng Sydney, trong khi tài liệu kiến trúc ban đầu dùng Singapore. Chưa kết luận toàn bộ tài nguyên đã đồng nhất Region.

## 4. Lộ trình và trách nhiệm

Triển khai thủ công và ghi evidence song song → kiểm thử/demo/đo baseline → hoàn thiện cost và clean-up → tái tạo CDK riêng. Vi phụ trách kiến trúc/security/cost; Hoài Nam phụ trách inbound/data/REST; Duy phụ trách Telegram/WS/outbound/hosting; Nhật Anh phụ trách frontend; Trung Nam phụ trách observability/QA/biên tập. Đóng góp cá nhân phải có evidence tương ứng.

## 5. Tiêu chí nghiệm thu

- Telegram nhận và trả lời hai chiều trên AWS; mock local được ghi tách biệt.
- Hai agent xem thay đổi qua WS, xin vé mới khi reconnect và resync lịch sử.
- Cognito, ticket một lần, webhook secret, quyền role và origin guard có kiểm thử phù hợp.
- Dedupe, retry, DLQ và trạng thái outbound phản ánh đúng code/version đã deploy.
- Có ảnh từng bước, video/link demo, số đo p50/p95 với cách đo, bảng cost và runbook dọn tài nguyên.

Đây là mục tiêu nghiệm thu, chưa phải kết quả đã đạt.

## 6. Ngân sách và rủi ro

Guide v3 nêu dự toán lõi **8,50 USD/tháng**, AI tùy chọn **0,06 USD**, Budget **10 USD/tháng**. Báo cáo chưa có estimate Calculator/export hoặc Billing để kiểm chứng các con số này, chưa xác nhận giá theo Sydney. Chúng được ghi là dữ liệu của kế hoạch, không là báo giá hiện tại hay chi phí thực tế. Phần 5.5 sẽ bổ sung nguồn/ngày giá, giả định, thuế/credits và so sánh tối ưu.

Các rủi ro chính gồm khác biệt tài liệu với code/Region, retry gây gửi trùng sang Telegram, endpoint origin bị gọi trực tiếp, reconnect bỏ lỡ event và chi phí tài nguyên ngoài baseline. Giảm thiểu bằng inventory/version rõ ràng, trạng thái UNKNOWN, test direct-origin, REST resync, log/cảnh báo và kiểm tra tài nguyên còn sót.

## 7. Đầu ra dự kiến

Báo cáo song ngữ theo template FCAJ, Workshop 22 trang, mã frontend/backend, bộ minh chứng đã làm sạch và runbook tái tạo/dọn dẹp. Phần Workshop trình bày chi tiết thao tác và kết quả khi đã có bằng chứng.
