---
title: "Luồng tin nhắn"
date: 2026-12-10
weight: 1
chapter: false
pre: " <b> 5.4.1 </b> "
draft: true
params:
  owner: "Nhật Anh"
  contributors: ["Duy","Trung Nam"]
  report_section: "5.4.1"
---

## Mục tiêu và điều kiện

Kiểm luồng Telegram → Portal → Telegram, đồng bộ hai agent và phân biệt kênh mô phỏng. Cần cloud build, Cognito users, webhook đã đăng ký, SQS mapping và WebSocket hoạt động. Chưa có evidence để ghi các ca sau là đạt.

| Mã | Thao tác | Kết quả mong đợi | Thực tế |
| --- | --- | --- | --- |
| M01 | Gửi tin Telegram có mã thử duy nhất | Một tin INBOUND, đúng hội thoại, UI cập nhật không refresh | Chưa kiểm chứng |
| M02 | Agent nhận hội thoại và phản hồi | Telegram nhận nội dung; lưu SENT và phát OUTBOUND_MESSAGE | Chưa kiểm chứng |
| M03 | Mở hai agent, đổi trạng thái/phân công | Hai UI nhận CONVERSATION_UPDATED; tranh quyền có 409 phù hợp | Chưa kiểm chứng |
| M04 | Đóng RESOLVED rồi khách nhắn mới | Hội thoại mở lại theo logic đã deploy | Chưa kiểm chứng |
| M05 | Gửi từ Simulator từng kênh | Có nhãn mô phỏng; outbound deliveredVia=simulator | Chưa kiểm chứng |
| M06 | Ngắt/kết nối lại WS, phát tin trong lúc ngắt | Ticket mới và REST resync bù tin bị lỡ | Chưa kiểm chứng |

Ghi ngày, config/commit, mã tin thử, ảnh hai phía và log đã lọc cho từng ca. Không dùng dữ liệu khách thật. Ghi riêng kết quả mock local và cloud; mã nguồn hỗ trợ một tính năng chưa đủ để kết luận M01–M06 đạt.
