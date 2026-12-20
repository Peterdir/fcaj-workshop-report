---
title: "Worklog tuần 10"
date: 2026-12-04
weight: 10
chapter: false
draft: false
pre: " <b> 1.10. </b> "
---

## Mục tiêu tuần 10

**Thời gian:** 30/11/2026 – 04/12/2026

- Triển khai các thành phần hạ tầng AWS được phân công cho OmniInbox tại Sydney (`ap-southeast-2`): Telegram Bot & lưu Bot Token trên SSM, WebSocket API (`omni-ws-handler`) và luồng gửi tin đi (`omni-outbound-sender`).
- Bám sát tiến độ bàn giao tài nguyên chung của nhóm (Cognito, SSM Parameter Store, IAM Roles, bảng DynamoDB và REST API).

## Công việc triển khai trong tuần

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | - Rà soát mã nguồn, biến môi trường và bộ test local của `omni-ws-handler` và `omni-outbound-sender`<br>- Thống nhất quy ước triển khai tại Sydney (`ap-southeast-2`) và thông số Cognito với nhóm | 30/11/2026 | 30/11/2026 | Tài liệu & repo nhóm |
| 3 | - Tạo Telegram Bot qua BotFather và kiểm tra đặc tả Telegram Bot API (`setWebhook`, `sendMessage`, header `X-Telegram-Bot-Api-Secret-Token`)<br>- Đóng gói sẵn các file ZIP triển khai cho `omni-ws-handler` và `omni-outbound-sender` | 01/12/2026 | 01/12/2026 | <https://core.telegram.org/bots/api> |
| 4 | - Lưu Telegram Bot Token an toàn vào SSM Parameter Store (`SecureString` mã hóa bằng KMS) đồng bộ với cấu hình SSM của nhóm | 02/12/2026 | 02/12/2026 | [SSM Parameter Store](https://docs.aws.amazon.com/systems-manager/latest/userguide/secure-string-parameter-kms-encryption.html) |
| 5 | - Tiếp nhận IAM Role cho Lambda và API Gateway; triển khai Lambda `omni-ws-handler` (Node.js 22.x / arm64)<br>- Tạo API Gateway WebSocket API (`$connect`, `$disconnect`, `$default` hai chiều) và deploy stage `prod` kèm throttling và CloudWatch access logging | 03/12/2026 | 03/12/2026 | [API Gateway WebSocket](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api.html) |
| 6 | - Triển khai Lambda `omni-outbound-sender` với IAM Role và biến môi trường tương ứng<br>- Bàn giao WebSocket API ID và endpoint để nhóm giới hạn quyền `ManageConnections` và tích hợp frontend; cập nhật worklog tuần 10 | 04/12/2026 | 04/12/2026 | [AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html) |

## Kết quả đạt được tuần 10

- Tạo Telegram Bot và lưu trữ an toàn Bot Token trên SSM Parameter Store (`SecureString`), không lộ bí mật trong mã nguồn hay tin nhắn trao đổi.
- Triển khai thành công `omni-ws-handler` và WebSocket API stage `prod` có throttling và CloudWatch access logging.
- Triển khai xong `omni-outbound-sender` và bàn giao thông số WebSocket API để nhóm bổ sung quyền và kiểm thử tích hợp ở Tuần 11.
