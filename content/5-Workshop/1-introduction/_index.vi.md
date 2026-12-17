---
title: "Giới thiệu"
date: 2026-12-10
weight: 1
chapter: false
pre: " <b> 5.1. </b> "
draft: true
params:
  owner: "Vi"
  contributors: ["Hoài Nam","Duy","Nhật Anh"]
  report_section: "5.1"
---

## Bài toán và phạm vi

OmniInbox hợp nhất hội thoại để nhóm CSKH nhỏ theo dõi tin, phân công và phản hồi trên một giao diện. Telegram là kênh thật duy nhất; Shopee, Zalo và WebChat là mô phỏng. AI qua Bedrock là tùy chọn. Kịch bản 2 agent / 6.000 tin mỗi tháng là giả định trong kế hoạch v3.

## Thành phần và luồng dữ liệu

1. Trình duyệt tải web từ CloudFront → S3 private/OAC. Trong thiết kế v3, WAF gắn CloudFront và behavior `/prod/*` chuyển REST/webhook tới API Gateway Regional, không cache.
2. Ingest kiểm webhook, đẩy SQS và trả xác nhận nhận vào hàng đợi. Normalizer xử lý batch, dùng idempotency và DynamoDB transaction để ghi tin/cập nhật hội thoại. Record lỗi trả về `batchItemFailures`, sau số lần nhận cấu hình sẽ tới DLQ.
3. Nhân viên đăng nhập Cognito, tải dữ liệu REST, xin ticket qua `POST /ws-ticket`, rồi kết nối trực tiếp WebSocket. Ba event là `NEW_MESSAGE`, `OUTBOUND_MESSAGE`, `CONVERSATION_UPDATED`.
4. Outbound lấy kênh/người nhận từ hội thoại, gửi Telegram thật hoặc ghi kết quả mô phỏng, lưu trạng thái rồi broadcast. Reconnect tải lại dữ liệu REST để bù event bị lỡ.

| Bảng | Khóa / chức năng |
| --- | --- |
| OmniConversations | `conversationId`; GSI `gsi-all-by-time` cho danh sách theo thời gian |
| OmniMessages | `conversationId` + `messageId`; lịch sử tin |
| OmniIdempotency | `messageKey`; chống trùng và vé WS, TTL dọn dữ liệu |
| OmniWSConnections | `connectionId`; kết nối và `clientType`, TTL |

## Trạng thái kiến trúc và minh chứng

Chưa có sơ đồ nhóm tự vẽ trong bộ nguồn được đọc. Bổ sung bản sơ đồ có AWS icons, source chỉnh sửa và ảnh export sau khi đối chiếu inventory. Không dùng sơ đồ khái niệm thay cho minh chứng production.

Tài liệu ban đầu dùng Singapore; bản ghi WS/S3 của Duy ngày 09/12 dùng Sydney. Giữ nhãn Region của từng evidence, chờ chốt toàn bộ môi trường. CloudFront/WAF và origin guard là thiết kế cần kiểm chứng; source local chưa có logic origin guard như guide v3 yêu cầu.
