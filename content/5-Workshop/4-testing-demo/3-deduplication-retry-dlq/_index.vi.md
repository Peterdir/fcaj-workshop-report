---
title: "Retry & DLQ"
date: 2026-12-10
weight: 3
chapter: false
pre: " <b> 5.4.3 </b> "
draft: true
params:
  owner: "Hoài Nam"
  contributors: ["Trung Nam"]
  report_section: "5.4.3"
---

## Cơ chế trong mã nguồn

Normalizer claim idempotency theo kênh/người gửi/message ID, dùng trạng thái PROCESSING → DONE và ghi message/conversation bằng transaction. Code local dùng lock stale 20 giây; SAM mặc định normalizer timeout 10 giây, SQS visibility 60 giây, maxReceiveCount 5. Cấu hình manual phải ghi theo version thật.

Outbound dùng requestId cho một thao tác gửi, conditional claim và các trạng thái SENDING/SENT/FAILED/UNKNOWN. Telegram là tác động ngoài transaction DynamoDB; timeout chưa rõ kết quả không được coi là chắc chắn thất bại để gửi lại vô điều kiện.

| Ca | Thao tác thử có kiểm soát | Cần quan sát | Trạng thái |
| --- | --- | --- | --- |
| R01 | Nộp lại cùng inbound payload | Không tăng số tin/lần xử lý nghiệp vụ đã hoàn tất | Chưa chạy AWS |
| R02 | Cùng message_id, khác chat Telegram | Không gộp nhầm hai khách | Chưa chạy AWS |
| R03 | Lỗi một record trong batch | Chỉ record lỗi nằm batchItemFailures | Chưa chạy AWS |
| R04 | Fault injection ở môi trường test | Retry rồi DLQ, alarm và redrive sau sửa | Chưa chạy AWS |
| R05 | Gửi lại cùng requestId | Không tạo thao tác gửi mới ngoài logic idempotency | Chưa chạy AWS |
| R06 | Retry FAILED; thử SENDING/UNKNOWN | FAILED được claim, ca chưa rõ bị chặn | Chưa chạy AWS |

Thu record counts, logs và trạng thái trước/sau, không chỉ ảnh UI. Tắt fault injection sau thử nghiệm; không redrive toàn queue production để minh họa. Unit test local phải ghi tách khỏi kết quả AWS.
