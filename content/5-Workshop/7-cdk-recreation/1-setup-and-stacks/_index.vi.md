---
title: "Chuẩn bị & Stack"
date: 2026-12-10
weight: 1
chapter: false
pre: " <b> 5.7.1 </b> "
draft: true
params:
  owner: "Vi"
  contributors: ["Hoài Nam","Duy","Nhật Anh"]
  report_section: "5.7.1"
---

## Quy trình dự kiến

Thiết kế cấu hình môi trường riêng, prefix/tags, dependencies và secret references từ ledger. Chọn Region theo baseline đã xác nhận; xử lý WAF CloudFront scope ở us-east-1 nếu dùng. Tách constructs data/queue, security, backend/REST, WS/hosting và observability. Chạy synth/diff sau khi có CDK app; rà quyền, removal policy, tài nguyên retained và không trỏ endpoint/bot manual. Chưa có source app hay output synth/diff để trình bày là đã thực hiện.

## Minh chứng

Chờ mã nguồn, lệnh, version và kết quả thực tế.
