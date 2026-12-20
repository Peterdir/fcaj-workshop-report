---
title: "Worklog tuần 8"
date: 2026-11-20
weight: 8
chapter: false
draft: false
pre: " <b> 1.8. </b> "
---

## Mục tiêu tuần 8

**Thời gian:** 16/11/2026 – 20/11/2026

- Thực hành workshop Serverless Chat với Amazon API Gateway WebSocket để nắm chắc cơ chế giao tiếp thời gian thực.
- Tìm hiểu giám sát ứng dụng serverless (CloudWatch Logs/Metrics, AWS X-Ray), đóng gói bằng AWS SAM và khung AWS Well-Architected trước khi bắt đầu đồ án.

## Công việc triển khai trong tuần

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 – 4 | - Thực hành workshop Serverless Chat với API Gateway WebSocket (`$connect`, `$disconnect`, `$default`, lưu `connectionId` trên DynamoDB và đẩy tin ngược về client qua Management API) | 16/11/2026 | 18/11/2026 | <https://000117.awsfcaj.com/> |
| 5 | - Thực hành giám sát ứng dụng serverless với Amazon CloudWatch Logs/Metrics/Alarms và truy vết bằng AWS X-Ray | 19/11/2026 | 19/11/2026 | <https://000085.awsfcaj.com/><br><https://000140.awsfcaj.com/> |
| 6 | - Tìm hiểu đóng gói ứng dụng serverless với AWS SAM (`template.yaml`, `sam build`), AWS Pricing Calculator và AWS Well-Architected Framework<br>- Cập nhật worklog tuần 8 | 20/11/2026 | 20/11/2026 | <https://000080.awsfcaj.com/> |

## Kết quả đạt được tuần 8

- Hiểu rõ vòng đời kết nối WebSocket, cách quản lý `connectionId` trên DynamoDB và đẩy sự kiện thời gian thực từ Lambda xuống client.
- Biết cách đọc log, metric trên CloudWatch và truy vết luồng xử lý qua nhiều hàm Lambda.
- Hoàn tất giai đoạn 8 tuần học nền tảng AWS, sẵn sàng bước vào giai đoạn khởi động đồ án ở Tuần 9.
