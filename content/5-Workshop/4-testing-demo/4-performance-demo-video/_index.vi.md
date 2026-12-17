---
title: "Hiệu năng & Video"
date: 2026-12-10
weight: 4
chapter: false
pre: " <b> 5.4.4 </b> "
draft: true
params:
  owner: "Trung Nam"
  contributors: ["Nhật Anh"]
  report_section: "5.4.4"
---

## Phương pháp đo dự kiến

Đo riêng thời gian Lambda từ CloudWatch REPORT và độ trễ đầu-cuối của tin từ client tới UI. Ghi Region, code version, memory, workload, thời gian thử, số mẫu và cách đồng bộ đồng hồ. Tách warm/cold, Telegram thật/mô phỏng; không lấy duration Lambda làm E2E.

Xuất các mẫu thô đã làm sạch từ latency tracker/CloudWatch. Nêu cách tính percentile, cỡ mẫu, số lỗi/timeouts và thời gian bị loại nếu có. So sánh tối ưu phải dùng cùng workload và chỉ thay một yếu tố.

| Chỉ số | Baseline | Sau tối ưu | Nguồn |
| --- | --- | --- | --- |
| E2E p50/p95 | Chưa đo | Chưa đo | Chờ dữ liệu |
| Lambda duration p50/p95 | Chưa đo | Chưa đo | Chờ REPORT |
| Error/timeout, cỡ mẫu | Chưa đo | Chưa đo | Chờ log |

## Kịch bản video

Giới thiệu phạm vi → login → Telegram inbound → agent nhận và trả lời → agent thứ hai thấy cập nhật → Simulator có nhãn → reconnect/resync → cảnh báo/test lỗi đã thực hiện → cost/cleanup. Hiển thị commit và ngày demo, che thông tin nhạy cảm. Chưa có link video/production được xác minh; bổ sung sau khi quay và xem lại.
