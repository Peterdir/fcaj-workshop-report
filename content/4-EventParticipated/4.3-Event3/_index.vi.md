---
title: "Sự kiện 3: FCAJ Community Day 14/11"
date: 2026-11-14
weight: 3
chapter: false
draft: false
pre: " <b> 4.3. </b> "
---

# Bài thu hoạch "First Cloud AI Journey: Community Day 14/11"

**Thời gian:** 14/11/2026

Buổi FCAJ Community Day ngày 14/11 xoay quanh bài toán đưa ứng dụng AI từ bản demo thử nghiệm lên môi trường doanh nghiệp trên AWS, đồng thời đi sâu vào cách thiết kế kiến trúc cho AI Agent (định danh, ngữ cảnh và bộ nhớ).

## Danh sách diễn giả
- **Khang Duong** – FCAJ member
- **Nguyen Quoc Bao** – Cloud Engineer, AWS First Cloud AI Journey
- **Huynh An Khung** – AI Engineer, FPT Software

---

## Những nội dung đáng chú ý

### 1. Từ Prototype đến Production: Enterprise AI trên Cloud
Một điểm tôi nhớ rất rõ trong phần này là ví dụ so sánh giữa **nhà bếp gia đình, chuỗi nhà hàng và bếp trung tâm** để giải thích sự khác nhau giữa AI thử nghiệm (Prototype), AI doanh nghiệp (Enterprise AI) và Cloud Computing. Ở môi trường học thuật hay làm demo, mình thường chỉ quan tâm mô hình trả lời có chính xác không. Nhưng khi đưa lên hệ thống phục vụ nhiều người dùng thật, bài toán phải tính thêm 4 trụ cột: bảo mật (Security), khả năng mở rộng (Scalability), độ tin cậy (Reliability) và chi phí (Cost).

Trên AWS, các dịch vụ như Lambda, IAM, KMS, Amazon Bedrock (kèm Guardrails) và Bedrock AgentCore hỗ trợ giảm phần gánh nặng hạ tầng và kiểm soát rủi ro. Ngoài ra, để tối ưu chi phí thì không nên dùng mô hình lớn cho mọi tác vụ — có thể tách tác vụ đơn giản cho model nhỏ hơn và kết hợp caching cho các yêu cầu lặp lại.

### 2. Kiến trúc lõi của AI Agent (AgentCore)
Phần thứ hai đi vào các thành phần giúp một AI Agent hoạt động ổn định trong thực tế:
- **Định danh & phân quyền (AgentCore Identity):** tách bạch hai chiều xác thực — chiều người dùng gọi vào Agent (Inbound) và chiều Agent gọi ra các công cụ/tài nguyên bên ngoài (Outbound).
- **Xây dựng ngữ cảnh (Context Engineering):** chất lượng câu trả lời phụ thuộc nhiều vào cách kết hợp System Prompt, tài liệu RAG, Tools, lịch sử hội thoại và bộ nhớ.
- **Quản lý bộ nhớ (AgentCore Memory):** phân biệt bộ nhớ ngắn hạn (giữ ngữ cảnh trong phiên chat hiện tại) và bộ nhớ dài hạn (lưu thông tin, sở thích người dùng và tri thức rút trích được để dùng lại cho các lần sau), kèm theo các bài toán khó về lưu trữ, cập nhật và bảo mật dữ liệu nhớ.

---

## Điều tôi rút ra và áp dụng

- Một bản demo chạy ổn trên máy cá nhân vẫn còn cách khá xa môi trường production; khi thiết kế bất kỳ hệ thống nào (kể cả đồ án OmniInbox không dùng AI nặng) vẫn phải đặt các yêu cầu phi chức năng như phân quyền IAM, bảo mật dữ liệu và giới hạn chi phí lên hàng đầu.
- Nếu sau này làm ứng dụng tích hợp LLM/Agent, cần chú ý chọn model vừa đủ theo độ phức tạp tác vụ, áp dụng caching và theo dõi log/observability để kiểm soát cả hiệu năng lẫn chi phí.
- Tách rõ ngữ cảnh ngắn hạn và dài hạn giúp chatbot tự nhiên hơn mà không đẩy toàn bộ lịch sử dài vào mọi prompt.

## Cảm nhận sau buổi Community Day

Buổi này giúp tôi hình dung rõ hơn khoảng cách giữa việc gọi API AI cho chạy ra kết quả với việc vận hành một hệ thống AI thật cho doanh nghiệp. Cách diễn giả dùng ví dụ đời thường để giải thích kiến trúc giúp nội dung kỹ thuật đỡ khô khan và dễ nhớ hơn nhiều.

---

## Một số hình ảnh tại sự kiện

![Ảnh sự kiện 3 - 1](/images/4-EventParticipated/4.3-Event3/event3-1.jpg)

![Ảnh sự kiện 3 - 2](/images/4-EventParticipated/4.3-Event3/event3-2.jpg)

![Ảnh sự kiện 3 - 3](/images/4-EventParticipated/4.3-Event3/event3-3.jpg)
