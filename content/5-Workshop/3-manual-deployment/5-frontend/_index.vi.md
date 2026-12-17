---
title: "Giao diện Frontend"
date: 2026-12-10
weight: 5
chapter: false
pre: " <b> 5.3.5 </b> "
draft: true
params:
  owner: "Nhật Anh"
  contributors: ["Duy"]
  report_section: "5.3.5"
---

## Mục tiêu và cấu trúc giao diện

Frontend dùng React 19, Vite 6 và Tailwind CSS 4. Agent Portal quản lý hội thoại; Simulator tạo tin Shopee/Zalo/WebChat với nhãn mô phỏng. Mã `src/services/auth.js` xử lý Cognito SRP/token; `apiClient.js` gọi REST và WS; `useInbox.js` điều phối trạng thái UI. Điều hướng dùng hash: `/#login`, `/#inbox`, `/#simulator`.

## Quy trình chuẩn bị build cloud

1. Ghi commit frontend và cài dependency bằng `npm.cmd ci`; chạy `npm.cmd test`.
2. Tạo `.env.production.local` từ `.env.example`. Đặt `VITE_USE_MOCK=false`, REST URL là CloudFront public base URL có `/prod`, WS URL là endpoint `wss://…/prod` trực tiếp, pool/client ID đúng Region. `VITE_AGENT_LIST` phải khớp định danh agent; AI/fault UI giữ tắt nếu chưa được chốt.
3. Chỉ bật `VITE_SIMULATOR_WEBHOOK_AUTH` khi route `/simulator/webhook/{channel}` đã gắn Cognito. Không đặt app-client secret, bot token hoặc origin secret vào bất kỳ biến `VITE_*` nào vì cấu hình frontend đi vào bundle.
4. Chạy `npm.cmd run build`. `prebuild` kiểm cấu hình để chặn mock hoặc placeholder; không bỏ qua bước này để có build demo.
5. Bàn giao `dist/`, commit, cấu hình public và ngày build cho Duy. Upload ở mục 5.3.6 sau khi CloudFront/OAC/REST behavior sẵn sàng.

## Đồng bộ và hành vi lỗi

Frontend dùng `encodeURIComponent` với conversation ID có `#`. WS xin ticket mới mỗi lần nối, ping mỗi 5 phút, reconnect backoff và resync qua REST. Ba event cập nhật tin mới, tin phản hồi và hội thoại. `requestId` được giữ cho cùng thao tác gửi; các trạng thái SENDING/UNKNOWN không được xử lý như FAILED để retry tự động.

## Minh chứng cần bổ sung

Chưa xác nhận build nào đang phục vụ trên AWS. Cần ảnh login thật, Portal/Simulator gắn nhãn, WS cập nhật hai tab, reconnect/logout và commit khớp build trên CloudFront. Local mock không chứng minh luồng AWS.
