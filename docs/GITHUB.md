# Push báo cáo local lên GitHub

Chưa thực hiện push trong phiên tạo báo cáo. Repository đích do bạn chọn. Không dùng remote của template `thienluhoan/fcj-workshop-template` để push báo cáo cá nhân.

## 1. Kiểm tra tại local

```powershell
cd D:\Subject\AWS\Project\fcaj-workshop-report
node scripts/check-report.mjs
hugo --buildDrafts --destination .cache/draft --panicOnWarning
hugo --minify --panicOnWarning
```

Nếu chưa thêm Hugo vào PATH, thay `hugo` bằng `& .\.tools\hugo\hugo.exe` khi file đó có sẵn. Xem trước bằng `hugo server --buildDrafts`, kiểm tra EN và `/vi/`.

## 2. Tạo repository rỗng

Trên GitHub, tạo repo tên **fcaj-workshop-report** trong account của bạn. Không khởi tạo README, license hay `.gitignore` ở GitHub để tránh lịch sử không cùng gốc. Chọn public/private theo nhu cầu. Mọi file được push đều nhìn thấy bởi người có quyền đọc repo, kể cả `draft: true`.

## 3. Khởi tạo Git và push

Các lệnh sau dành cho thư mục báo cáo chưa có `.git`. Nếu đã init, bỏ dòng `git init`; nếu đã có origin thì kiểm tra `git remote -v` và dùng `git remote set-url origin ...` khi cần. Thay `YOUR_GITHUB_USERNAME` trước khi chạy.

```powershell
git init -b main
git status --short
git add README.md .gitignore config.toml .github archetypes content docs layouts scripts static themes
git diff --cached --stat
git diff --cached --check
git commit -m "docs: initialize bilingual OmniInbox FCAJ report"
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/fcaj-workshop-report.git
git push -u origin main
```

Git có thể mở trình đăng nhập GitHub qua credential manager. Không đặt token vào URL remote hoặc file báo cáo. Nếu commit báo thiếu danh tính, đặt `git config user.name "Tên của bạn"` và `git config user.email "Email GitHub của bạn"` trong thư mục này rồi commit lại.

Các lần viết tiếp:

```powershell
git status --short
git add content docs static
git diff --cached --check
git commit -m "docs: update workshop evidence and report"
git push
```

## 4. GitHub Pages — tùy chọn sau khi đã review

Workflow `.github/workflows/hugo.yml` kiểm nguồn, build toàn bộ draft để bắt lỗi và build bản chỉ có trang đã duyệt. Push không tự công bố website. Khi muốn công bố:

1. Trong Settings → Pages, chọn **GitHub Actions** làm Build and deployment source.
2. Hoàn thiện VI/EN và chuyển đúng các trang đã review sang `draft: false`, gồm cả trang cha. Không bật `--buildDrafts` cho bản công bố.
3. Push, đợi job `build` đạt. Vào Actions → **Validate and publish report** → Run workflow ở nhánh main, bật `publish`.
4. Xem URL từ job publish và thử menu, đổi ngôn ngữ, ảnh trên đường dẫn `/<repo>/`.

Workflow dùng metadata repository để tạo `baseURL`, nên không cần hard-code account trong config. Cách cấu hình permissions/artifact/deploy theo [GitHub Docs: custom workflows for Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages). Hỗ trợ private Pages tùy gói tài khoản; kiểm tra điều kiện trong tài liệu đó nếu dùng repo private.

Nếu chỉ cần lưu báo cáo trên GitHub, dừng sau bước push; không cần bật Pages.
