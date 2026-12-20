---
title: "Worklog tuần 11"
date: 2026-12-11
weight: 11
chapter: false
draft: false
pre: " <b> 1.11. </b> "
---

## Mục tiêu tuần 11

**Thời gian:** 07/12/2026 – 11/12/2026

- Xác minh luồng WebSocket thời gian thực và nhắn tin Telegram hai chiều sau khi nhóm bổ sung quyền IAM `ManageConnections`.
- Triển khai hosting frontend bằng Amazon S3 private, Origin Access Control (OAC) và Amazon CloudFront; hoàn thành bài blog kỹ thuật, kịch bản kiểm thử xác thực và tài liệu Workshop song ngữ cho phần mình phụ trách.

## Công việc triển khai trong tuần

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | - Sau khi nhóm bổ sung quyền `execute-api:ManageConnections` cho WebSocket API, kiểm thử xác thực ticket một lần bằng `wscat`, `PING`/`PONG` và lọc sự kiện theo `clientType`<br>- Đăng ký Telegram Webhook kèm `X-Telegram-Bot-Api-Secret-Token` và kiểm thử luồng nhắn tin hai chiều Telegram ↔ Portal | 07/12/2026 | 07/12/2026 | [WebSocket IAM](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-control-access-iam.html)<br><https://core.telegram.org/bots/api> |
| 3 | - Tạo S3 bucket private tại Sydney (`ap-southeast-2`) có bật Block Public Access<br>- Hoàn tất xác minh tài khoản CloudFront qua AWS Support, tạo CloudFront distribution dùng OAC, cấu hình behavior `/prod/*` và custom header `x-omni-origin-verify` phối hợp cùng nhóm | 08/12/2026 | 08/12/2026 | [Amazon CloudFront OAC](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html) |
| 4 | - Upload bản build Vite frontend (`dist/`), chạy CloudFront invalidation và xử lý lỗi `AccessDenied` khi mở `/#login` (cấu hình default root object và bucket policy)<br>- Phối hợp khóa CORS production với thành viên phụ trách REST API | 09/12/2026 | 09/12/2026 | Tài liệu & repo nhóm |
| 5 | - Phối hợp nhóm rà soát các kịch bản kiểm thử xác thực (WebSocket thiếu/dùng lại/hết hạn ticket trả `401`, Telegram webhook sai secret trả `403`)<br>- Viết các bài blog kỹ thuật và chụp/chuẩn hóa ảnh minh chứng (che token/secret) cho mục Workshop `5.3.4` và `5.3.6` | 10/12/2026 | 10/12/2026 | [Các bài blog đã đăng](../../3-blogsposted/) |
| 6 | - Soạn hướng dẫn Workshop song ngữ VI/EN cho các hạng mục được phân công và đối chiếu cấu hình triển khai với sơ đồ kiến trúc cùng nhóm<br>- Cập nhật worklog tuần 11 | 11/12/2026 | 11/12/2026 | [Workshop](../../5-workshop/) |

## Kết quả đạt được tuần 11

- Xác minh hoạt động ổn định của xác thực ticket WebSocket một lần, đẩy sự kiện thời gian thực và luồng nhắn tin Telegram hai chiều.
- Triển khai thành công S3 private + OAC + CloudFront phục vụ cả frontend tĩnh và đường dẫn API/webhook `/prod/*` qua HTTPS.
- Xử lý triệt để bước xác minh CloudFront và lỗi `AccessDenied` ở `/#login`, hoàn thành bài blog kỹ thuật và bàn giao tài liệu cùng ảnh minh chứng cho mục `5.3.4` và `5.3.6`.
