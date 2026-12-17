---
title: "Chi phí & tối ưu"
date: 2026-12-10
weight: 5
chapter: false
pre: " <b> 5.5. </b> "
draft: true
params:
  owner: "Vi"
  contributors: ["Hoài Nam","Duy","Trung Nam"]
  report_section: "5.5"
---

## Cơ sở dự toán

Kế hoạch nhóm v3 ghi 2 nhân viên / 6.000 tin mỗi tháng, lõi **8,50 USD/tháng**, AI tùy chọn **0,06 USD**, Budget **10 USD/tháng**. Đây là số được trích từ tài liệu kế hoạch, chưa được xác minh bằng Calculator hoặc hóa đơn trong bộ nguồn đã đọc. Không xem là giá hiện tại, mức cam kết hay chi phí đã trả. Region Sydney trong ghi nhận manual cần được phản ánh vào estimate cuối.

## Bảng cần hoàn thiện bằng AWS Pricing Calculator

| Nhóm | Giả định cần nhập / ghi nguồn | Dự toán xác minh |
| --- | --- | --- |
| API Gateway REST/WS | Request, tin WS, phút kết nối | Chờ estimate |
| Lambda | Invocation, memory, duration, architecture từng hàm | Chờ estimate |
| DynamoDB | Reads/writes, transaction, storage, GSI, PITR | Chờ estimate |
| SQS | Request, payload, polling/retry | Chờ estimate |
| S3/CloudFront | Storage, request, transfer và pricing plan | Chờ estimate |
| WAF | Web ACL/rules/request trong workload | Chờ estimate |
| Cognito/SSM/CloudWatch/SNS/CloudTrail | Usage, logs, retention, alarm, audit storage | Chờ estimate |
| Bedrock tùy chọn | Model/Region, tokens/call và số lần gọi | Chưa bật/xác minh |

Bổ sung URL/export Calculator, ngày giá, Region, giả định, khoản bao gồm/loại trừ, thuế và tác động credits/free tier. Baseline phải bao phủ tài nguyên có thật; không bỏ WAF hoặc GSI chỉ để giảm tổng.

## Chi phí thực tế và tối ưu

Billing là số trong kỳ demo thực tế, không phải estimate tháng. Ghi kỳ, Usage, credits/free tier và chi phí CDK test riêng. Chưa có Billing để kết luận chênh lệch.

Tối ưu đề xuất: rà memory/duration Lambda, log retention, SQS polling, dữ liệu TTL phù hợp và lựa chọn CloudFront pricing plan. Arm64/on-demand/cache SSM là lựa chọn có trong code/cấu hình, chưa đồng nghĩa mức tiết kiệm đã đo. Chỉ ghi số giảm chi phí khi có trước/sau cùng workload và kiểm soát độ trễ/lỗi. Budget là cảnh báo, không tự động giới hạn chi tiêu.
