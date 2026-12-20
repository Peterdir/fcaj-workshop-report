---
title: "Tự đánh giá"
date: 2026-12-17
weight: 6
chapter: false
draft: false
pre: " <b> 6. </b> "
---

Trong thời gian thực tập tại chương trình **AWS First Cloud AI Journey (FCAJ)** từ **01/10/2026** đến **18/12/2026**, tôi có dịp làm quen và thực hành trực tiếp các dịch vụ AWS từ nền tảng (IAM, VPC, EC2, S3, RDS) đến kiến trúc Serverless.

Quá trình làm việc giúp tôi hiểu rõ hơn cách các dịch vụ AWS kết nối với nhau ngoài thực tế thay vì chỉ làm từng bài lab rời rạc, đặc biệt là khâu đọc log, kiểm tra quyền IAM, xử lý lỗi CloudFront/S3 và phối hợp bàn giao thông số với các thành viên trong nhóm.

Dưới đây là phần tự đánh giá cá nhân theo các tiêu chí trong kỳ thực tập:

| STT | Tiêu chí | Mô tả | Tốt | Khá | Trung bình |
| --- | --- | --- | :---: | :---: | :---: |
| 1 | **Kiến thức và kỹ năng chuyên môn** | Áp dụng các dịch vụ AWS Serverless vào phần việc được giao và xử lý cấu hình thực tế | ☐ | ✅ | ☐ |
| 2 | **Khả năng học hỏi** | Tự tìm hiểu bài lab trên FCAJ, đọc AWS Docs và Telegram Bot API để áp dụng vào đồ án | ✅ | ☐ | ☐ |
| 3 | **Chủ động** | Chủ động kiểm tra lỗi khi deploy (xác minh tài khoản CloudFront qua AWS Support, sửa lỗi `AccessDenied` khi mở `/#login`) | ✅ | ☐ | ☐ |
| 4 | **Tinh thần trách nhiệm** | Hoàn thành các hạng mục được phân công, thu thập ảnh minh chứng và bàn giao cho nhóm | ✅ | ☐ | ☐ |
| 5 | **Kỷ luật** | Tuân thủ quy định chương trình, cập nhật worklog và bám tiến độ nộp bài | ✅ | ☐ | ☐ |
| 6 | **Tính cầu tiến** | Tiếp thu góp ý của nhóm khi rà soát cấu hình Region, chuẩn hóa ảnh và tài liệu Hugo | ✅ | ☐ | ☐ |
| 7 | **Giao tiếp** | Trao đổi đầu vào/đầu ra với các thành viên phụ trách IAM, REST API, frontend và QA | ☐ | ✅ | ☐ |
| 8 | **Hợp tác nhóm** | Phối hợp ghép luồng Telegram, WebSocket, CloudFront/WAF và giải quyết conflict trên Git | ✅ | ☐ | ☐ |
| 9 | **Ứng xử chuyên nghiệp** | Tôn trọng đồng đội, giữ bảo mật token/secret (không gửi token qua chat, không đưa vào ảnh chụp) | ✅ | ☐ | ☐ |
| 10 | **Tư duy giải quyết vấn đề** | Khoanh vùng nguyên nhân lỗi qua CloudWatch Logs, `wscat` và kiểm tra cấu hình từng bước | ☐ | ✅ | ☐ |
| 11 | **Đóng góp vào dự án** | Triển khai và hoàn thiện tài liệu cho phần Telegram, WebSocket, outbound và S3/CloudFront hosting | ✅ | ☐ | ☐ |
| 12 | **Tổng thể** | Đánh giá chung quá trình thực tập 12 tuần | ✅ | ☐ | ☐ |

### Điểm cần cải thiện

- **Rà soát sớm các phụ thuộc giữa các phần trong nhóm:** Ở giai đoạn đầu deploy còn phải chờ hoặc đối chiếu lại vài thông số (Region, origin URL, quyền IAM); lần sau nên chốt bảng thông số chung kỹ hơn ngay từ đầu.
- **Tốc độ đọc tài liệu gốc và debug:** Với các lỗi cấu hình đặc thù của AWS (như CloudFront behavior, default root object, quyền OAC/IAM) vẫn mất khá nhiều thời gian dò từng bước; cần rèn thêm thói quen đọc tài liệu chính thức và kiểm tra bằng CLI song song với Console.
- **Viết tài liệu và lưu minh chứng song song tốt hơn:** Nên chụp ảnh, đặt tên file gọn và ghi chú ngay sau mỗi bước cấu hình để tránh dồn nhiều việc vào tuần cuối.
