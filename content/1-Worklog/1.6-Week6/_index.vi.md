---
title: "Worklog tuần 6"
date: 2026-11-06
weight: 6
chapter: false
draft: false
pre: " <b> 1.6. </b> "
---

## Mục tiêu tuần 6

**Thời gian:** 02/11/2026 – 06/11/2026

- Nắm chắc xác thực người dùng với Amazon Cognito và quản lý bí mật/cấu hình qua AWS Systems Manager Parameter Store kết hợp AWS KMS.
- Tìm hiểu theo dõi lịch sử thay đổi cấu hình trên tài khoản AWS với AWS CloudTrail.

## Công việc triển khai trong tuần

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 – 4 | - Thực hành xác thực người dùng với Amazon Cognito (tạo User Pool, App Client, luồng đăng nhập, kiểm tra JWT và Cognito Authorizer) | 02/11/2026 | 04/11/2026 | <https://000081.awsfcaj.com/> |
| 5 | - Tìm hiểu AWS KMS và AWS Systems Manager Parameter Store (lưu secret dạng `SecureString` thay vì ghi cứng trong mã nguồn) | 05/11/2026 | 05/11/2026 | <https://000031.awsfcaj.com/> |
| 6 | - Tìm hiểu cơ bản về AWS CloudTrail (Management Events, Event History để truy vết thay đổi cấu hình)<br>- Cập nhật worklog tuần 6 | 06/11/2026 | 06/11/2026 | <https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html> |

## Kết quả đạt được tuần 6

- Tạo và cấu hình được Cognito User Pool, hiểu rõ cách client lấy JWT token và xác thực khi gọi API.
- Nắm được cách lưu token và thông tin nhạy cảm an toàn trên SSM Parameter Store mã hóa bằng KMS.
- Hiểu cách dùng CloudTrail để tra cứu lịch sử thao tác quản trị tài nguyên trên AWS.
