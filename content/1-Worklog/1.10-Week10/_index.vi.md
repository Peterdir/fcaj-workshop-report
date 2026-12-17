---
title: "Worklog tuần 10"
date: 2026-12-04
weight: 10
chapter: false
draft: true
pre: " <b> 1.10. </b> "
---

## Mục tiêu tuần 10

**Thời gian:** 30/11/2026 – 04/12/2026

- Tìm hiểu giám sát và truy vết lỗi trên ứng dụng serverless (CloudWatch, X-Ray), sau đó dành thời gian đọc kỹ tài liệu phân công và source code hai repo để chuẩn bị triển khai.

## Công việc triển khai trong tuần

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 – 3 | - Tìm hiểu giám sát ứng dụng serverless với CloudWatch Logs/Metrics và truy vết lỗi bằng AWS X-Ray | 30/11/2026 | 01/12/2026 | <https://000085.awsfcaj.com/><br><https://000140.awsfcaj.com/> |
| 4 – 6 | - Đọc tài liệu phân công của nhóm, rà soát source code 2 repo backend/frontend cho phần Telegram, WebSocket, outbound, hosting và chạy test local chuẩn bị deploy<br>- Cập nhật worklog | 02/12/2026 | 04/12/2026 | Tài liệu nhóm |

## Kết quả đạt được tuần 10

- Biết cách xem log, metric và truy vết luồng request qua nhiều hàm Lambda để tìm lỗi nhanh hơn.
- Nắm rõ phạm vi công việc được giao (Telegram Bot, `omni-ws-handler`, `omni-outbound-sender`, S3/CloudFront hosting) và các đầu vào cần phối hợp với nhóm.
- Chạy kiểm tra local trên repo backend và frontend thành công trước khi bước vào giai đoạn deploy thực tế.
