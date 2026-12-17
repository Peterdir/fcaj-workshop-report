---
title: "Sự kiện 3: FCAJ Community Day 14/11"
date: 2026-11-14
weight: 3
chapter: false
draft: true
pre: " <b> 4.3. </b> "
---

# Bài thu hoạch "First Cloud AI Journey: Community Day 14/11"

## Mục đích của sự kiện
- **Tìm hiểu về Enterprise AI:** Hiểu rõ sự khác biệt giữa việc xây dựng mô hình AI thử nghiệm và triển khai hệ thống AI trong môi trường doanh nghiệp.
- **Nâng cao tư duy thiết kế hệ thống:** Tìm hiểu bốn yếu tố quan trọng trong quá trình triển khai AI, bao gồm bảo mật, khả năng mở rộng, độ tin cậy và chi phí.
- **Cập nhật kiến thức công nghệ:** Tìm hiểu vai trò của Cloud Computing và các dịch vụ AWS như AWS Lambda, Amazon Bedrock, Amazon Bedrock AgentCore trong việc xây dựng và vận hành hệ thống AI.
- **Tối ưu hóa việc sử dụng AI:** Tìm hiểu cách lựa chọn mô hình AI phù hợp với từng tác vụ nhằm nâng cao hiệu quả xử lý và tối ưu chi phí vận hành.

## Danh sách diễn giả
- **Khang Duong** - FCAJ member
- **Nguyen Quoc Bao** - Cloud Engineer AWS First Cloud AI Journey
- **Huynh An Khung** - AI Engineer FPT Software

---

## Nội dung nổi bật

### 1. From Prototype to Production: Secure, Reliable, Scalable Enterprise AI on the Cloud
- **Academic AI vs. Enterprise AI:** AI trong môi trường học thuật tập trung vào độ chính xác, trong khi AI doanh nghiệp hướng đến giá trị kinh doanh, xử lý dữ liệu liên tục thay đổi và phục vụ số lượng lớn người dùng.
- **The Four Pillars:** Bốn yếu tố quan trọng khi triển khai hệ thống AI trong thực tế gồm Security (bảo mật), Scalability (khả năng mở rộng), Reliability (độ tin cậy) và Cost (chi phí).
- **AI Security:** Sử dụng AWS KMS, IAM và Guardrails để bảo vệ dữ liệu, kiểm soát quyền truy cập và giảm thiểu rủi ro liên quan đến AI.
- **AWS Toolbox:** Tìm hiểu AWS Lambda, Amazon Bedrock và Amazon Bedrock AgentCore trong việc triển khai và vận hành ứng dụng AI trên Cloud.
- **Use AI Wisely:** Sử dụng mô hình AI lớn để điều phối các mô hình nhỏ hơn, lựa chọn mô hình phù hợp với từng tác vụ và áp dụng caching để tối ưu chi phí.

### 2. The Core of Agent
- **AgentCore Identity:** Tìm hiểu cơ chế quản lý danh tính và quyền truy cập của người dùng cũng như AI Agent.
- **Inbound & Outbound Authentication:** Phân biệt cơ chế xác thực và phân quyền khi người dùng truy cập AI Agent và khi AI Agent truy cập các công cụ, tài nguyên bên ngoài.
- **Building Context for Agents:** Xây dựng ngữ cảnh cho AI Agent thông qua System Prompt, Documents (RAG), Tools, Instructions, Memory và Message History.
- **AgentCore Memory:** Quản lý bộ nhớ ngắn hạn (Short-term Memory) để lưu trữ các tương tác và bộ nhớ dài hạn (Long-term Memory) để lưu trữ thông tin, sở thích người dùng và kiến thức được trích xuất.
- **Agentic Memory Challenges:** Những thách thức trong việc quản lý bộ nhớ AI Agent như khả năng mở rộng lưu trữ, cập nhật thông tin, độ chính xác khi truy xuất, bảo mật và giám sát hệ thống.

---

## Những gì học được

### Tư duy xây dựng hệ thống Enterprise AI
- **Production-oriented Mindset:** Một hệ thống AI không chỉ cần độ chính xác cao mà còn phải đảm bảo khả năng vận hành, bảo mật và mở rộng.
- **Cloud-based AI:** Tận dụng các dịch vụ Cloud để giảm khối lượng quản lý cơ sở hạ tầng và hỗ trợ triển khai AI.
- **Right task, right model:** Không nhất thiết sử dụng mô hình AI lớn cho mọi tác vụ.
- **Cost Optimization:** Kết hợp lựa chọn mô hình và caching để cân bằng giữa hiệu suất và chi phí vận hành.

### Kiến thức về AI Agent và AgentCore
- **Authentication & Authorization:** Hiểu được sự khác biệt giữa xác thực danh tính và kiểm soát quyền truy cập trong hệ thống AI Agent.
- **Context Engineering:** Cung cấp đầy đủ ngữ cảnh, tài liệu và công cụ để AI Agent thực hiện nhiệm vụ hiệu quả hơn.
- **Short-term & Long-term Memory:** Hiểu cách AI Agent duy trì ngữ cảnh hội thoại và tái sử dụng thông tin từ những lần tương tác trước.
- **Memory Management:** Nhận thức được tầm quan trọng của việc tổ chức, bảo mật, cập nhật và truy xuất dữ liệu bộ nhớ.

---

## Ứng dụng vào công việc
- **Non-functional Requirements:** Quan tâm đến bảo mật, hiệu suất, độ tin cậy và khả năng mở rộng khi phát triển phần mềm.
- **AWS Services:** Tìm hiểu và áp dụng AWS Lambda, Amazon Bedrock vào các dự án phù hợp.
- **AI Model Selection:** Lựa chọn mô hình AI dựa trên độ phức tạp của từng tác vụ.
- **Caching & Monitoring:** Áp dụng cơ chế lưu trữ kết quả phù hợp để tái sử dụng và giám sát hoạt động nhằm tối ưu hiệu suất hệ thống.
- **Implement Agent Security:** Áp dụng JWT, IAM và các cơ chế phân quyền khi xây dựng ứng dụng tích hợp AI Agent.
- **Improve AI Context:** Kết hợp System Prompt, RAG, Tools và Memory để cải thiện chất lượng phản hồi của AI.
- **Integrate AgentCore Memory:** Tìm hiểu cách xây dựng chatbot có khả năng ghi nhớ ngữ cảnh và cá nhân hóa trải nghiệm người dùng.
- **Agent Observability:** Theo dõi và giám sát quá trình hoạt động của AI Agent nhằm hỗ trợ phát hiện lỗi và cải thiện hiệu suất.

---

## Trải nghiệm trong event

Tham gia buổi *First Cloud AI Journey: Community Day 14/11* giúp tôi hiểu rõ hơn khoảng cách giữa việc làm một bản demo AI chạy được trên máy cá nhân với việc đưa hệ thống đó lên môi trường doanh nghiệp thực tế.

### Học hỏi từ phần chia sẻ của diễn giả
- Ví dụ so sánh giữa nhà bếp gia đình, chuỗi nhà hàng và bếp trung tâm giúp tôi hình dung rất nhanh sự khác biệt giữa Prototype, Enterprise AI và Cloud Computing.
- Nắm rõ hơn các yêu cầu kỹ thuật và vận hành cần đáp ứng khi đưa một sản phẩm từ môi trường thử nghiệm ra production.

### Bài học rút ra
- Một sản phẩm chạy tốt ở môi trường thử nghiệm chưa chắc đã sẵn sàng để triển khai cho người dùng thật.
- Khi phát triển hệ thống AI, cần cân bằng giữa chất lượng đầu ra, giá trị kinh doanh, khả năng vận hành ổn định và chi phí.

---

## Một số hình ảnh khi tham gia sự kiện

![Ảnh sự kiện 3 - 1](/images/4-EventParticipated/4.3-Event3/event3-1.jpg)

![Ảnh sự kiện 3 - 2](/images/4-EventParticipated/4.3-Event3/event3-2.jpg)

![Ảnh sự kiện 3 - 3](/images/4-EventParticipated/4.3-Event3/event3-3.jpg)

> **Tổng kết:** Sự kiện mang lại nhiều kiến thức thực tế về cách đưa hệ thống AI từ prototype lên môi trường doanh nghiệp dựa trên bốn trụ cột (Security, Scalability, Reliability, Cost) và các dịch vụ AWS, đồng thời giúp tôi hiểu sâu hơn về kiến trúc AgentCore từ định danh, ngữ cảnh đến quản lý bộ nhớ.
