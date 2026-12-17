---
title: "Sự kiện 2: FCAJ Community Day 31/10"
date: 2026-10-31
weight: 2
chapter: false
draft: true
pre: " <b> 4.2. </b> "
---

# Bài thu hoạch "First Cloud AI Journey: Community Day 31/10"

## Mục đích của sự kiện
- **Chia sẻ kinh nghiệm thực tế:** Cách các doanh nghiệp xây dựng, tự động hóa và mở rộng quy trình phát triển phần mềm.
- **Cập nhật kiến thức công nghệ:** Tìm hiểu AWS Lambda, Amazon SQS, Serverless và hệ thống xử lý bất đồng bộ.
- **Định hướng nghề nghiệp:** Giúp sinh viên biết cần chuẩn bị kỹ năng gì để thực tập và làm việc trong ngành Cloud/Software Engineering.
- **Khuyến khích tham gia Open Source:** Hướng dẫn đóng góp vào các dự án mã nguồn mở để phát triển kỹ năng và xây dựng hồ sơ nghề nghiệp.

## Danh sách diễn giả
- **Thinh Nguyen** - STYL Solutions
- **Henry Duc Bui** - CloudThinker
- **Hung Tran** - NAB
- **Dao Luong** - FCAJ
- **Khanh Duong** - FCAJ
- **Tuan Tran** - FCAJ

---

## Nội dung nổi bật

### 1. Những bài học kinh nghiệm từ việc xây dựng các nhà máy sản xuất phần mềm
- **AI đang thay đổi quy trình phát triển phần mềm:** Thay vì lập trình viên trực tiếp viết toàn bộ code, họ có thể đưa ra ý tưởng, yêu cầu và mục tiêu để AI Agent phân tích, triển khai và tạo Pull Request trên GitHub.
- **Talk first, code last:** Ưu tiên thảo luận, phân tích yêu cầu và thống nhất giải pháp trước khi bắt đầu viết code. Quy trình gồm: *Talk → Decide → Ticket → Build*.
- **Tập trung vào mục tiêu thay vì hướng dẫn từng bước:** Khi giao việc cho AI, cần mô tả rõ kết quả mong muốn và để AI đề xuất các phương án thực hiện.
- **Quản lý và điều phối nhiều AI Agent:** Xây dựng môi trường làm việc tập trung, giúp AI truy cập tài liệu, source code và các hệ thống cần thiết.
- **Tự động hóa quy trình phát triển:** AI có thể tạo các Pull Request nhỏ, hỗ trợ đánh giá rủi ro, tự động merge và tận dụng kết quả kiểm thử chung để tiết kiệm thời gian.

### 2. Bắt đầu và duy trì tính nhất quán với việc đóng góp vào mã nguồn mở
- **Open Source Contribution Challenges:** Những khó khăn khi bắt đầu đóng góp vào các dự án mã nguồn mở lớn như Kubernetes và Cilium, đặc biệt là sự cạnh tranh giữa các contributors để nhận và hoàn thành issues.
- **Long Review Time:** Quá trình review Pull Request có thể kéo dài, diễn giả đưa ra ví dụ phải chờ đến 6 tháng để nhận được lần review đầu tiên.
- **Clear and Simple Issues:** Lựa chọn những issues có yêu cầu rõ ràng, phạm vi phù hợp và sử dụng GitHub labels như `good first issue`, `triaged`, `ready to implement` để xác định công việc.
- **Batch Change & Refactoring:** Tận dụng các công việc thay đổi hoặc tái cấu trúc code trên diện rộng nhưng có quy tắc triển khai rõ ràng để đóng góp vào các dự án lớn.

---

## Những gì học được

### Tư duy phát triển phần mềm với AI
- **Talk first, code last:** Ưu tiên thảo luận, phân tích vấn đề và thống nhất giải pháp trước khi bắt đầu viết code.
- **Goal-oriented prompting:** Tập trung mô tả mục tiêu và kết quả mong muốn thay vì hướng dẫn AI từng bước thực hiện.
- **Prompt for divergence:** Yêu cầu AI đề xuất nhiều hướng giải quyết, phân tích ưu nhược điểm trước khi lựa chọn giải pháp tối ưu.
- **Human-AI collaboration:** Con người đóng vai trò định hướng, đưa ra quyết định và kiểm soát chất lượng, trong khi AI Agent hỗ trợ triển khai các tác vụ kỹ thuật.

### Quy trình phát triển phần mềm với AI Agent
- **Talk → Decide → Ticket → Build:** Quy trình phát triển phần mềm bắt đầu từ thảo luận với AI, thống nhất giải pháp, tạo task và để AI Agent thực hiện.
- **AI-driven development:** Sử dụng AI Agent để hỗ trợ viết code, refactor, kiểm thử và tạo Pull Request trên GitHub.
- **Centralized agent control:** Tổ chức một thư mục quản lý tập trung chứa tài liệu, skills và hướng dẫn để AI Agent có thể làm việc với nhiều repositories và môi trường khác nhau.
- **Small Pull Requests:** Chia nhỏ các thay đổi trong source code để dễ review, kiểm thử, đánh giá rủi ro và tự động merge khi đáp ứng điều kiện an toàn.

### Tư duy đóng góp mã nguồn mở
- **Open Source Mindset:** Đóng góp mã nguồn mở không chỉ là viết code mà còn bao gồm tìm hiểu hệ thống, đọc tài liệu, trao đổi với maintainers và tuân thủ quy trình phát triển của dự án.
- **Consistency over Quantity:** Ưu tiên duy trì đóng góp đều đặn và có chất lượng thay vì chỉ tập trung vào số lượng Pull Request.
- **Overcoming Contribution Barriers:** Hiểu được những khó khăn thường gặp như thời gian review kéo dài, sự cạnh tranh trong việc nhận issues và tâm lý thiếu tự tin khi đóng góp vào các dự án lớn.
- **Community Collaboration:** Học cách giao tiếp, tiếp nhận feedback và phối hợp với maintainers cũng như những contributors khác.

---

## Ứng dụng vào công việc
- **Áp dụng AI-driven workflow:** Sử dụng quy trình *Talk → Decide → Ticket → Build* khi phát triển các chức năng mới trong dự án.
- **Improve prompting skills:** Mô tả rõ yêu cầu, mục tiêu, constraints và expected outcomes để AI đề xuất giải pháp hiệu quả hơn.
- **Integrate AI coding agents:** Sử dụng Codex hoặc các AI coding tools để hỗ trợ phân tích source code, phát triển tính năng, refactor và debugging.
- **Implement GitHub Pull Request workflow:** Chia nhỏ công việc thành các Pull Request độc lập, kết hợp code review và automated testing trước khi merge.
- **Start Open Source Contributing:** Tìm kiếm những repositories phù hợp với kiến thức hiện tại, ưu tiên các dự án sử dụng Java, Spring Boot, React hoặc TypeScript.
- **Find Good First Issues:** Sử dụng GitHub labels như `good first issue`, `help wanted`, `triaged` để lựa chọn những issues phù hợp với năng lực.

---

## Trải nghiệm trong event

Tham gia workshop *FCAJ Community Day* tại TP.HCM giúp tôi có góc nhìn thực tế hơn về cách AI đang thay đổi quy trình phát triển phần mềm tại các doanh nghiệp công nghệ. Đồng thời, tôi cũng hiểu rõ hơn những cơ hội và khó khăn khi bắt đầu đóng góp cho các dự án mã nguồn mở lớn.

### Học hỏi từ kinh nghiệm thực tế của diễn giả
- Diễn giả chia sẻ những kinh nghiệm thực tế trong quá trình xây dựng và vận hành mô hình Software Factory với sự tham gia của AI Agent.
- Hiểu rõ hơn cách doanh nghiệp sử dụng AI để tự động hóa quá trình phát triển phần mềm, từ phân tích yêu cầu đến viết code, tạo Pull Request và kiểm thử.
- Diễn giả chia sẻ những khó khăn khi bắt đầu tham gia cộng đồng Open Source, bao gồm thời gian chờ review kéo dài và sự cạnh tranh trong việc lựa chọn issues.
- Ngay cả khi đã có nền tảng lập trình, việc đóng góp vào các dự án lớn vẫn đòi hỏi khả năng đọc hiểu source code, tuân thủ quy trình và kiên trì xử lý feedback từ maintainer.

### Bài học rút ra
- AI không chỉ là công cụ viết code mà có thể tham gia vào nhiều giai đoạn của Software Development Life Cycle (SDLC).
- Tư duy giải quyết vấn đề và thiết kế hệ thống ngày càng quan trọng khi AI có khả năng tự động thực hiện nhiều tác vụ lập trình.
- **Start small, stay consistent:** Bắt đầu từ những công việc nhỏ, phù hợp với năng lực và duy trì đóng góp thường xuyên.
- **Issue selection matters:** Lựa chọn đúng issue giúp tiết kiệm thời gian, giảm khó khăn và nâng cao khả năng hoàn thành Pull Request.

---

## Một số hình ảnh khi tham gia sự kiện

![Ảnh sự kiện 2](/images/4-EventParticipated/4.2-Event2/event2-1.jpg)

> **Tổng kết:** Sự kiện giúp tôi tiếp cận mô hình Software Factory với quy trình *Talk → Decide → Ticket → Build* và cách phối hợp AI coding agents hiệu quả, đồng thời trang bị hướng tiếp cận thực tế để bắt đầu đóng góp vào các dự án mã nguồn mở.
