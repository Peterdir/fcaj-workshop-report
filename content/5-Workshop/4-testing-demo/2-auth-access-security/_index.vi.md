---
title: "Bảo mật & phân quyền"
date: 2026-12-10
weight: 2
chapter: false
pre: " <b> 5.4.2 </b> "
draft: true
params:
  owner: "Vi"
  contributors: ["Trung Nam","Hoài Nam","Duy"]
  report_section: "5.4.2"
---

## Phạm vi kiểm tra

Kiểm soát REST bằng Cognito, vé WS một lần, webhook secret và edge/origin. Ảnh trong nguồn ghi nhận kết nối WS thiếu ticket trả 401; chưa suy rộng kết quả đó sang ticket hợp lệ, hết hạn hoặc reuse.

![WebSocket từ chối thiếu ticket](/images/5-Workshop/5-4-2/03-websocket-missing-ticket-401.png)

| Ca | Điều kiện | Kết quả mong đợi | Thực tế |
| --- | --- | --- | --- |
| A01 | REST thiếu/sai/hết hạn JWT | Bị từ chối, không trả dữ liệu hội thoại | Chờ kiểm |
| A02 | WS không có ticket | 401 | Có ảnh ghi nhận trong nguồn |
| A03 | Ticket mới, dùng lại, quá expiresAt | Lần đầu hợp lệ; reuse/expired bị từ chối | Chờ kiểm |
| A04 | Telegram secret thiếu/sai | Không enqueue | Chờ kiểm |
| A05 | Agent khác gửi hội thoại đang có owner | Conflict theo code đã deploy | Chờ kiểm |
| E01 | Truy cập S3 công khai trực tiếp | Bị chặn; CloudFront đọc qua OAC được | Chờ kiểm |
| E02 | `/prod/*` qua CloudFront | Đúng origin/stage; JSON và mã API được giữ | Chờ kiểm |
| E03 | Request thử khớp rule WAF được kiểm soát | WAF Block có evidence, không ảnh hưởng webhook hợp lệ | Chờ kiểm |
| E04 | Gọi REST origin trực tiếp với JWT hợp lệ, thiếu/sai origin header | Origin guard từ chối trước nghiệp vụ | Chờ kiểm |
| E05 | Lặp API động và phát thay đổi dữ liệu | API không cache; lỗi 403/404 không thành HTML 200 | Chờ kiểm |

Ảnh Block Public Access hoặc IAM role đã gắn chưa chứng minh OAC/least privilege. Cần bucket policy, role actions/resources, Web ACL association và kết quả request. Source checkout hiện thiếu origin guard theo v3; ghi rõ version gói có guard trước khi kết luận E04 đạt. Không lưu giá trị header secret/JWT/ticket vào evidence.
