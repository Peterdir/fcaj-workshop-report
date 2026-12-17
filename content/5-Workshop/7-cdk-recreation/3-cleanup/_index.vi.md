---
title: "Dọn dẹp CDK"
date: 2026-12-10
weight: 3
chapter: false
pre: " <b> 5.7.3 </b> "
draft: true
params:
  owner: "Vi"
  contributors: ["Trung Nam","Hoài Nam","Duy"]
  report_section: "5.7.3"
---

## Quy trình dự kiến

Lưu evidence, dừng webhook/traffic test, xác nhận đúng stack/account/Region rồi thực hiện destroy theo removal policy đã review khi kết thúc môi trường test. Rà S3 versions, tables/backups retained, log buckets, CloudFront/WAF, IAM/SSM và CDK bootstrap. Bootstrap có thể dùng chung, không xóa mặc định. Ghi tài nguyên còn lại và Billing; manual-demo phải tiếp tục hoạt động. Đây là kế hoạch, chưa có biên bản destroy.

## Minh chứng

Chờ mã nguồn, lệnh, version và kết quả thực tế.
