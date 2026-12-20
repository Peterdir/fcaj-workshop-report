---
title: "Worklog tuần 9"
date: 2026-11-27
weight: 9
chapter: false
draft: false
pre: " <b> 1.9. </b> "
---

## Mục tiêu tuần 9

**Thời gian:** 23/11/2026 – 27/11/2026

- Khởi động đồ án nhóm **OmniInbox**, chốt phạm vi đề tài và phân công trách nhiệm giữa các thành viên.
- Phối hợp cùng nhóm hoàn thiện thiết kế kiến trúc AWS Serverless tại Region Sydney (`ap-southeast-2`) kết hợp CloudFront/WAF Global, ước tính chi phí, đánh giá rủi ro và chốt tài liệu Proposal.

## Công việc triển khai trong tuần

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | - Họp nhóm khởi động dự án, thống nhất đề tài và phạm vi **OmniInbox** (Telegram kênh thật + 3 kênh mô phỏng: Shopee, Zalo, WebChat)<br>- Chốt phân công công việc (phụ trách Telegram Bot & Webhook, WebSocket API & `omni-ws-handler`, `omni-outbound-sender`, và S3/CloudFront hosting) | 23/11/2026 | 23/11/2026 | [Proposal](../../2-proposal/) |
| 3 | - Phân tích yêu cầu hệ thống, luồng tin nhắn inbound/outbound, các trạng thái gửi (`SENDING`, `SENT`, `FAILED`, `UNKNOWN`) và cơ chế ticket WebSocket một lần<br>- Thống nhất bộ dịch vụ AWS Serverless tại Sydney (`ap-southeast-2`) cùng CloudFront và AWS WAF Global | 24/11/2026 | 24/11/2026 | [AWS Serverless Architecture](https://aws.amazon.com/architecture/serverless/) |
| 4 | - Rà soát và hoàn thiện sơ đồ kiến trúc tổng thể OmniInbox, hợp đồng API/WebSocket và bảng thông số bàn giao giữa các thành viên | 25/11/2026 | 25/11/2026 | [Proposal](../../2-proposal/) |
| 5 | - Phối hợp nhóm ước tính chi phí trên AWS Pricing Calculator (mức nền **8,45\$/tháng** trước thuế, ngân sách **10\$/tháng** cảnh báo ở mức 80% và 100%) và đánh giá rủi ro (SQS/DLQ retry, WAF bảo vệ origin, Cognito/IAM) | 26/11/2026 | 26/11/2026 | [AWS Pricing Calculator](https://calculator.aws/#/estimate?id=2ec318ee48e87a4d9bcf951d3d545e9e7c58b79f) |
| 6 | - Chốt tài liệu Proposal của nhóm<br>- Rà soát mã nguồn 2 repo backend/frontend và chạy test local chuẩn bị cho giai đoạn triển khai Tuần 10<br>- Cập nhật worklog tuần 9 | 27/11/2026 | 27/11/2026 | Tài liệu & repo nhóm |

## Kết quả đạt được tuần 9

- Thống nhất với cả nhóm về phạm vi đồ án OmniInbox, ranh giới công việc và thông số tích hợp giữa các thành phần.
- Hoàn thiện sơ đồ kiến trúc Serverless, bảng ước tính chi phí (8,45\$/tháng), ma trận rủi ro và tài liệu Proposal đúng tiến độ.
- Kiểm tra chạy build/test local thành công trên hai repo backend và frontend, sẵn sàng triển khai trên AWS ở Tuần 10–11.
