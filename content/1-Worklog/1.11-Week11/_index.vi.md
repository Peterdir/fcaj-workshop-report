---
title: "Worklog tuần 11"
date: 2026-12-11
weight: 11
chapter: false
draft: true
pre: " <b> 1.11. </b> "
---

## Mục tiêu tuần 11

**Thời gian:** 07/12/2026 – 11/12/2026

- Hoàn thành bài blog kỹ thuật vào ngày 09/12/2026.
- Triển khai các hạng mục được nhóm phân công: Telegram Bot, WebSocket API, Lambda outbound và S3/CloudFront hosting, đồng thời thu thập minh chứng.

## Công việc triển khai trong tuần

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 – 3 | - Tìm hiểu thêm về tối ưu truy vấn DynamoDB và chốt lại danh sách thông số/quyền đầu vào với nhóm trước khi deploy | 07/12/2026 | 08/12/2026 | <https://000039.awsfcaj.com><br>Tài liệu nhóm |
| 4 | - Viết bài blog kỹ thuật chia sẻ kiến thức AWS đã học trong kỳ thực tập<br>- Tạo Telegram Bot, lưu token vào SSM Parameter Store và dựng WebSocket API (`omni-ws-handler`) | 09/12/2026 | 09/12/2026 | Tài liệu nhóm<br><https://core.telegram.org/bots/api> |
| 5 – 6 | - Triển khai Lambda `omni-outbound-sender`, dựng S3 private + OAC + CloudFront cho frontend<br>- Chụp ảnh minh chứng, viết tài liệu phần mình phụ trách theo cấu trúc Hugo và cập nhật worklog | 10/12/2026 | 11/12/2026 | Tài liệu nhóm<br><https://docs.aws.amazon.com/> |

## Kết quả đạt được tuần 11

- Hoàn thành bài blog kỹ thuật đúng kế hoạch ngày 09/12/2026.
- Lưu Telegram Bot Token an toàn trên SSM Parameter Store, triển khai `omni-ws-handler`, WebSocket API và `omni-outbound-sender` trên AWS.
- Khởi tạo xong S3 private kết hợp OAC và CloudFront để phục vụ giao diện frontend.
- Hoàn thiện phần tài liệu và ảnh minh chứng cho các mục được giao (Telegram, WebSocket, outbound, hosting) và ghép vào repo chung của nhóm.
