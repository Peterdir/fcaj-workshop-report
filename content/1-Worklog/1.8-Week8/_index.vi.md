---
title: "Worklog tuần 8"
date: 2026-11-20
weight: 8
chapter: false
draft: true
pre: " <b> 1.8. </b> "
---

## Mục tiêu tuần 8

**Thời gian:** 16/11/2026 – 20/11/2026

- Dành trọn tuần tập trung vào workshop Serverless Chat để nắm chắc cơ chế API Gateway WebSocket trước khi áp dụng cho OmniInbox.

## Công việc triển khai trong tuần

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 – 5 | - Thực hành workshop Serverless Chat với API Gateway WebSocket (`$connect`, `$disconnect`, lưu `connectionId` trong DynamoDB và gửi tin ngược về client qua Management API) | 16/11/2026 | 19/11/2026 | <https://000117.awsfcaj.com/> |
| 6 | - Ghi chú lại luồng WebSocket áp dụng cho OmniInbox (ticket kết nối, broadcast sự kiện)<br>- Cập nhật worklog | 20/11/2026 | 20/11/2026 | Tài liệu nhóm |

## Kết quả đạt được tuần 8

- Hiểu rõ vòng đời kết nối của API Gateway WebSocket và cách quản lý danh sách `connectionId` trên DynamoDB.
- Chạy thử thành công luồng push sự kiện thời gian thực từ Lambda xuống client.
- Rút ra được các lưu ý quan trọng khi áp dụng WebSocket vào OmniInbox (quản lý kết nối hết hạn, lọc sự kiện theo loại client).
