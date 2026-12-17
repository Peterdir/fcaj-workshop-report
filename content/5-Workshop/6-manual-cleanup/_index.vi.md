---
title: "Dọn dẹp"
date: 2026-12-10
weight: 6
chapter: false
pre: " <b> 5.6. </b> "
draft: true
params:
  owner: "Trung Nam"
  contributors: ["Vi","Hoài Nam","Duy","Nhật Anh"]
  report_section: "5.6"
---

## Phạm vi runbook

Đây là **hướng dẫn dự thảo chưa thực thi**, không phải biên bản đã xóa tài nguyên. Giữ manual-demo đến hết nhu cầu nộp/chấm. Owner review theo resource ledger, xác định tài nguyên dùng chung/giữ lại và dữ liệu cần sao lưu trước khi làm.

## Thứ tự theo phụ thuộc

1. Lưu evidence/build/config không bí mật, export dữ liệu cần giữ; ghi danh sách keep/delete theo environment. Dừng Simulator và ingress test; gỡ webhook của đúng bot khi chấm dứt demo.
2. Ngắt traffic edge. Vô hiệu hóa distribution rồi chờ trạng thái cho phép xóa; tháo liên kết WAF trước khi xóa Web ACL. Gỡ OAC/bucket policy theo tài nguyên còn sử dụng, không xóa shared resource.
3. Tắt event-source mapping/trigger để không nhận thêm việc; rà tin queue/DLQ chưa xử lý. Xóa API/stage, Lambda và integration thuộc demo theo ledger.
4. Sau khi bảo toàn dữ liệu cần thiết, dọn SQS/DLQ và DynamoDB. Kiểm tra backups/PITR và dữ liệu retained. Với S3 có versioning, rà versions/delete markers trước khi kết luận bucket trống.
5. Dọn Cognito, parameter SSM, role/policy riêng sau khi consumer đã ngừng. Xoay/revoke bot token nếu ngừng sử dụng; giữ bí mật dùng chung theo owner quyết định.
6. Export log/audit cần lưu rồi dọn log groups, alarms, metric filters, SNS, CloudTrail/trail storage và Budget chỉ khi không dùng chung. Kiểm tra log/access bucket và tài nguyên `us-east-1` của WAF nếu có.

## Xác nhận sau dọn

Đối chiếu ledger từng ID ở Sydney, Singapore và vùng liên quan; ghi đã xóa/giữ/lý do/người xác nhận. Rà tài nguyên retained và Billing/Usage sau độ trễ cập nhật. Không kết luận chi phí bằng 0 chỉ vì đã xóa các Lambda chính. CDK bootstrap và môi trường cdk-test được kiểm riêng tại 5.7.3.
