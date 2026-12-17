---
title: "Chuẩn bị"
date: 2026-12-10
weight: 2
chapter: false
pre: " <b> 5.2. </b> "
draft: true
params:
  owner: "Vi"
  contributors: ["Nhật Anh","Duy"]
  report_section: "5.2"
---

## Đầu vào cần có

Tài khoản AWS có quyền theo phân công, Region đã xác nhận, Budget/cảnh báo, Telegram bot, danh sách agent và quyền đọc source frontend/backend. Backend Lambda dùng Node.js 22.x/arm64 theo cấu hình nguồn. Không tạo tài nguyên hay nhập secret trong bước viết báo cáo này.

## Chuẩn bị môi trường

1. Ghi Account/Region/environment và owner vào ledger; xác nhận Sydney hay Singapore trước khi dùng ARN hoặc URL. WAF scope CloudFront được quản lý tại `us-east-1` theo thiết kế v3.
2. Vi chuẩn bị Cognito, IAM, các SSM SecureString và budget. Hoài Nam chuẩn bị data/queue/REST; Trung Nam chuẩn bị logging; Duy chuẩn bị bot/WS/hosting. Theo dependency, tạo log group trước khi gọi Lambda.
3. Cài Git và Node phù hợp `engines` trong repo. Dùng `npm.cmd ci` để cài đúng lockfile; backend `npm.cmd run check`, frontend `npm.cmd test`. Lưu lệnh, phiên bản và kết quả ở ngày thực hiện, không lấy test cũ làm kết quả mới.
4. Phân biệt mock local, manual-demo và cdk-test. Bot, data, secrets và endpoints của CDK dùng riêng. Không ghi token/password/JWT/ticket vào Git.

## Checklist trước tích hợp

| Đầu vào | Nội dung cần bàn giao | Hiện trạng báo cáo |
| --- | --- | --- |
| Security | Pool/client ID, role ARN, parameter path; không có giá trị secret | Chờ xác nhận đủ |
| Data/API | 4 bảng, queue/mapping, REST origin, JWT authorizer/CORS | Chờ evidence |
| Edge | CloudFront public API base URL, OAC/WAF và origin guard | Chờ hoàn thiện |
| WS | `wss://…/prod` và management endpoint đúng loại | Có ghi nhận dựng ban đầu; chờ tích hợp |
| Frontend | Commit và build cloud với cấu hình public đúng | Chờ deployment evidence |
