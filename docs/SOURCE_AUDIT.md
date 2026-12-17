# Đối chiếu nguồn ngày 10/12/2026

## Các nguồn đã đọc

| Nguồn | Phiên bản local | Nội dung dùng cho bản nháp |
| --- | --- | --- |
| `fcaj-omniinbox-backend` | `10191b7` | 6 Lambda ESM, SAM, docs/API/schema/guide v3 và khung Workshop |
| `fcaj-omniinbox-frontend` | `5780e07` | React 19/Vite 6/Tailwind 4, Cognito SRP, REST/WS, mock, prebuild |
| `fcj-workshop-template` | `c49d601` | 7 phần, EN mặc định + VI, Hugo Learn, cấu hình build 0.134.3 |

Đây là phiên bản checkout nguồn, chưa phải danh sách code đã triển khai AWS. Báo cáo hiện tại không gọi AWS API để kiểm tra account/resources. Ảnh và ghi nhận triển khai được kế thừa từ `docs/report` của backend.

## Những điều có thể khẳng định từ mã

- Có 5 Lambda lõi và 1 Lambda AI tùy chọn. SAM dùng `nodejs22.x`, `arm64`, SQS/DLQ, 4 bảng DynamoDB, Cognito, REST/WS và observability.
- Inbound có kiểm webhook Telegram, giới hạn payload, chuẩn hóa, conditional idempotency và transaction. `STALE_LOCK_MS=20_000`; SAM mặc định timeout normalizer 10 giây, visibility SQS 60 giây.
- Outbound có `requestId` dạng 13 chữ số epoch ms + UUID, conditional claim và trạng thái `SENDING/SENT/FAILED/UNKNOWN`. Chỉ retry tin FAILED; không thể tuyên bố exactly-once cho tác động ngoài Telegram.
- WS ticket có hạn hợp lệ 60 giây; bản ghi ticket dùng TTL 300 giây để dọn. Handler dùng DeleteItem lấy ALL_OLD rồi kiểm expiresAt. TTL không thay cho kiểm hết hạn.
- Frontend gọi `encodeURIComponent` cho conversation ID; reconnect xin ticket mới và gọi resync. Có ba event NEW_MESSAGE / OUTBOUND_MESSAGE / CONVERSATION_UPDATED. `clientType` là lọc broadcast, không phải quyền IAM/role độc lập.
- Mock dùng localStorage/BroadcastChannel. Build production có `prebuild` chặn mock/placeholder. Frontend dùng điều hướng hash.

## Những điểm chưa đồng nhất cần khóa trước bản cuối

| Chủ đề | Nguồn / khác biệt | Cách ghi báo cáo |
| --- | --- | --- |
| Region | README/SAM/guide v3 ghi Singapore; ghi nhận 5.3.4/5.3.6 ngày 09/12 ghi Sydney | Nêu Sydney cho phần đã ghi nhận; chờ inventory toàn hệ thống, không thay Region hàng loạt |
| CloudFront/WAF | Guide gốc ở thư mục cha mô tả CF chỉ phục vụ S3; docs v3 mô tả CF hai origin bảo vệ web/REST/webhook | Lấy v3 làm thiết kế dự kiến, đối chiếu behavior/WAF thực tế trước kết luận |
| Origin guard | Docs v3 yêu cầu `X-Omni-Origin-Verify`; ảnh env outbound có `ORIGIN_VERIFY_PARAM`, nhưng `functions/` checkout hiện không có helper/logic tương ứng | Không khẳng định origin protection đã hoạt động; cần code ZIP, policy/secret và test direct-origin với JWT hợp lệ |
| SAM/CDK | Chỉ thấy `infra/template.yaml`; chưa thấy CDK app trong `infra/` | SAM là nguồn tham khảo, không chứng minh kiến trúc v3 đầy đủ hay CDK đã tái tạo |
| SAM coverage | Không thấy S3/CloudFront/WAF trong template hiện có | Không viết rằng deploy SAM một lệnh dựng toàn bộ hệ thống |
| Timeout/lock | Guide mô tả baseline manual 5s/30s/40s; code local dùng lock 20s và SAM 10s/60s | Ghi thông số theo phiên bản deploy thực tế, tránh trộn hai baseline |
| WS memory | README ghi 128 MB; nội dung/ảnh triển khai của Duy ghi 256 MB | Giữ số 256 MB cho ghi nhận manual; chờ xác nhận runtime/architecture/code |
| Chi phí | Guide cũ $5 budget/300k tin; v3 ghi 2 agent/6k tin, $8.50 dự toán, $10 budget | Số v3 chỉ là con số được trích từ kế hoạch, chưa là báo giá hay hóa đơn được kiểm chứng |
| Outbound | Một số prose cũ chỉ nêu SENT/FAILED và trạng thái gửi ở client | Dùng đủ bốn trạng thái từ code; không khẳng định mã đó là production |

## Quy tắc chọn nguồn

Mã nguồn mô tả hành vi của checkout. Ảnh/log/test có ngày, tài nguyên, config và code version mô tả trạng thái triển khai. Guide v3 mô tả mục tiêu. Khi chúng khác nhau, ghi khác biệt và yêu cầu evidence, không tự sửa ứng dụng trong nhiệm vụ viết báo cáo.
