# Sổ minh chứng biên tập

Ảnh kế thừa từ backend đã được che nhiều thông tin nhạy cảm. Kiểm tra trực quan trước khi công khai. Ghi ngày, environment, tài nguyên, config/code version, người thực hiện và kết quả ở mỗi evidence mới. Không lưu JWT, WS ticket, giá trị SSM, bot token, mật khẩu hoặc nội dung khách hàng thật.

| Mục | Đã có trong nguồn nhóm | Cần bổ sung |
| --- | --- | --- |
| 5.1 | Prose kiến trúc trong docs | Sơ đồ nhóm tự vẽ, inventory đồng nhất Region, ánh xạ production |
| 5.3.1 | Ảnh SSM Telegram token che giá trị | Cognito, IAM policies, các parameter khác, permission theo ARN |
| 5.3.2–3 | Mã nguồn/SAM và khung | 4 bảng/GSI/TTL, SQS/DLQ, mapping, Lambda version, REST auth/CORS |
| 5.3.4 | Lambda WS/outbound config/env, routes, two-way | Runtime/handler, IAM DynamoDB/ManageConnections, ticket hợp lệ/PONG, Telegram hai chiều |
| 5.3.5 | Frontend mã nguồn | Login, Portal/Simulator thật, build dùng CloudFront và commit triển khai |
| 5.3.6 | S3 Sydney và Block Public Access | CF origins/behavior/OAC/bucket policy, WAF association/test, origin guard |
| 5.3.7 | Khung giám sát | Logs/retention, access logs, metric filter, alarms/SNS, CloudTrail |
| 5.4.1 | Chưa có E2E xác nhận | Telegram hai chiều, 2 agent, phân công, reopen, mock/cloud label |
| 5.4.2 | Ảnh WebSocket thiếu ticket → 401 | Auth/ticket reuse/expiry, E01–E05, direct-origin rejection có JWT hợp lệ |
| 5.4.3 | Unit-test source | Dedupe thực tế, retry FAILED, UNKNOWN, DLQ/redrive |
| 5.4.4 | Frontend có latency tracker | CSV p50/p95, warm/cold, workload, mẫu đo, demo/video |
| 5.5 | Con số trong guide v3 | Calculator URL/export đúng Region, ngày giá, Billing, đo tối ưu |
| 5.6 | Bản runbook nháp | Review theo resource ledger; kết quả xóa chỉ ghi sau khi thực hiện |
| 5.7 | Kế hoạch | CDK app, synth/diff/deploy/test/destroy riêng, tài nguyên retained |

Lưu ảnh web vào `static/images/5-Workshop/<mã-mục>/`. Log/export cần chọn lọc và làm sạch trước khi thêm Git; không tự copy toàn bộ dữ liệu vận hành.
