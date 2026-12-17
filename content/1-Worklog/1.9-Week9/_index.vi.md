---
title: "Worklog tuần 9"
date: 2026-11-27
weight: 9
chapter: false
draft: true
pre: " <b> 1.9. </b> "
---

## Mục tiêu tuần 9

**Thời gian:** 23/11/2026 – 27/11/2026

- Học thêm về bảo mật Amazon S3, triển khai ứng dụng serverless với AWS SAM và xử lý sự kiện bất đồng bộ qua SQS/SNS.

## Công việc triển khai trong tuần

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 – 3 | - Thực hành các nguyên tắc bảo mật Amazon S3 (Block Public Access, Bucket Policy, giới hạn đọc qua CloudFront OAC) | 23/11/2026 | 24/11/2026 | <https://000069.awsfcaj.com> |
| 4 – 5 | - Tìm hiểu đóng gói và triển khai ứng dụng serverless bằng AWS SAM (`template.yaml`, `sam build`) | 25/11/2026 | 26/11/2026 | <https://000080.awsfcaj.com/> |
| 6 | - Đọc thêm về xử lý sự kiện bất đồng bộ SQS/SNS và chống xử lý trùng lặp<br>- Cập nhật worklog | 27/11/2026 | 27/11/2026 | <https://000083.awsfcaj.com/> |

## Kết quả đạt được tuần 9

- Nắm được cách khóa truy cập công khai trực tiếp vào S3 bucket và chỉ cho phép đọc thông qua CloudFront OAC.
- Hiểu cách khai báo các tài nguyên serverless trong file template của AWS SAM.
- Nắm rõ hơn cơ chế retry của SQS khi Lambda lỗi và lý do cần chống gửi trùng tin nhắn.
