# OmniInbox — Báo cáo đồ án AWS FCAJ

Báo cáo song ngữ VI/EN, dựa trên `fcj-workshop-template` (Hugo + `hugo-theme-learn`), backend OmniInbox và frontend Agent Portal / Customer Simulator. Bản đầu được chuẩn bị ngày **10/12/2026**. Đây là thư mục local; chưa push lên GitHub.

## Đọc và viết tiếp

- [Kế hoạch và thứ tự hoàn thiện](docs/REPORT_PLAN.md)
- [Kết quả đọc mã nguồn và những điểm cần xác nhận](docs/SOURCE_AUDIT.md)
- [Hướng dẫn push và GitHub Pages](docs/GITHUB.md)
- [Bảng minh chứng cần bổ sung](docs/EVIDENCE.md)
- [Kết quả kiểm tra bản đầu](docs/VALIDATION.md)
- [Workshop tiếng Việt](content/5-Workshop/_index.vi.md) · [English](content/5-Workshop/_index.md)

## Cấu trúc theo template

| Phần | Nội dung | Trạng thái bản đầu |
| --- | --- | --- |
| Trang chủ | Giới thiệu đồ án và điều hướng | Đã viết; chưa điền hồ sơ cá nhân |
| 1 | Worklog tuần 1–12 | Khung song ngữ, chờ nhật ký thật |
| 2 | Proposal OmniInbox | Đã viết bản nháp song ngữ |
| 3 | Ba bài blog | Khung, chờ URL bài đã đăng |
| 4 | Ba sự kiện | Khung, chờ ngày/ảnh/thông tin thật |
| 5 | Workshop 22 trang | Kế thừa khung nhóm và minh chứng; đã bắt đầu viết các mục kỹ thuật |
| 6 | Tự đánh giá | Khung theo đóng góp và minh chứng |
| 7 | Góp ý | Khung chờ trải nghiệm cá nhân |

`docs/` là tài liệu biên tập, không được Hugo xuất lên website. Theme được lưu trực tiếp trong repo, không cần submodule. Giữ giấy phép của theme tại `themes/hugo-theme-learn/LICENSE.md`; nguồn template: <https://github.com/thienluhoan/fcj-workshop-template>.

## Xem trước

Dùng **Hugo 0.134.3 extended**, cùng phiên bản template gốc, để tránh thay đổi API của theme cũ. Cài từ [hướng dẫn chính thức](https://gohugo.io/installation/windows/) và chọn đúng phiên bản trong Releases. Nếu có `.tools/hugo/hugo.exe` do lần kiểm tra local tạo ra, có thể dùng trực tiếp file đó thay cho `hugo`.

```powershell
cd D:\Subject\AWS\Project\fcaj-workshop-report
node scripts/check-report.mjs
hugo server --buildDrafts --bind 127.0.0.1
```

Mở `http://localhost:1313/vi/` cho tiếng Việt hoặc `http://localhost:1313/` cho tiếng Anh. `--buildDrafts` hiển thị các trang đang viết. Tất cả phần cá nhân và nội dung chưa được review giữ `draft: true`; bản build công bố không bật cờ này.

Trên máy hiện tại có thể chạy `./scripts/preview.ps1`: script tự tìm Hugo local trong `.tools/` hoặc trên PATH, kiểm tra nguồn rồi mở server có draft. Không cần cài npm dependency cho riêng repo báo cáo.

## Kiểm tra trước khi push

```powershell
node scripts/check-report.mjs
hugo --buildDrafts --destination .cache/draft --panicOnWarning
hugo --minify --panicOnWarning
```

Kiểm tra ảnh, đường dẫn, hai ngôn ngữ và số liệu trước khi chuyển một trang sang `draft: false`; trang cha cũng phải được duyệt. Commit Markdown, cấu hình, theme và ảnh đã che thông tin; không commit `public/`, `.tools/`, `.cache/` hoặc `.env`.

Workflow tự kiểm tra khi push/PR. Xuất bản Pages là thao tác riêng trong Actions, chỉ xuất các trang đã duyệt. Xem [hướng dẫn đầy đủ](docs/GITHUB.md).
