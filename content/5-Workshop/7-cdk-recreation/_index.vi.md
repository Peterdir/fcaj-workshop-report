---
title: "Tái tạo bằng CDK"
date: 2026-12-10
weight: 7
chapter: false
pre: " <b> 5.7. </b> "
draft: true
params:
  owner: "Vi"
  contributors: []
  report_section: "5.7"
---

## Mục tiêu tái tạo

CDK dự kiến tái tạo cấu hình manual đã kiểm chứng trong môi trường `cdk-test`, dùng dữ liệu, bot, secrets, endpoints và tên tài nguyên riêng. Chưa thấy CDK app trong thư mục infra được đọc; `infra/template.yaml` là SAM, không phải evidence CDK đã hoạt động.

Bắt đầu sau khi có baseline manual, inventory/evidence, test/cost và runbook clean-up được review. Không tự chuyển hoặc xóa manual-demo khi thử CDK.

{{% children /%}}
