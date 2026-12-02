# Bé Học Vui — Ứng dụng học mà chơi cho bé 4–6 tuổi

Web app PWA **vanilla HTML / CSS / JavaScript** (không build step, chạy offline), giúp bé **4–6 tuổi** làm quen chữ cái, số đếm, tư duy logic Montessori, vẽ & tô màu trước khi vào lớp 1.

- **An toàn & riêng tư:** Dữ liệu học tập chỉ lưu cục bộ trên thiết bị (`localStorage` `blg.progress.v2`, `IndexedDB`). Không quảng cáo, không tracker, không đăng nhập.
- **Khu vực phụ huynh:** Bảo vệ bằng cổng PIN SHA-256 + salt (hoặc giải toán khi quên PIN), hỗ trợ đa hồ sơ bé, giới hạn thời gian chơi, báo cáo tuần, gợi ý hoạt động ngoài màn hình và sao lưu/khôi phục JSON.

---

## 1. Cách chạy local

Yêu cầu: **Node.js ≥ 20** (cho test & `server.js`) hoặc **Python 3** (cho `run-local.bat`).

### Cách 1: Dùng Node.js (`server.js`)
```bash
node server.js
```
Mở trình duyệt tại `http://localhost:8000` (mặc định phục vụ `index.html`). Có thể cấu hình biến môi trường `PORT`, `CIT_TTS_URL`, `CIT_VOICE_ID`, `CIT_SPEED` nếu dùng local TTS.

### Cách 2: Dùng `run-local.bat` (Windows)
Chạy `run-local.bat` để khởi động `python -m http.server 8000` và mở `http://localhost:8000/test-local.html`.

---

## 2. Chạy kiểm thử (Tests)

Chạy toàn bộ các bộ test tự động (`test-*.js`):
```bash
# Kiểm tra cú pháp các file chính
node --check app.js
node --check sw.js
node --check activities-data.js
node --check audio-map.js
node --check skills.js
node --check progress.js

# Chạy toàn bộ test suite
for f in test-*.js; do node "$f"; done
```
Trên PowerShell (Windows):
```powershell
Get-ChildItem -Filter "test-*.js" | ForEach-Object { node $_.FullName }
```

### Đồng bộ Service Worker Precache
Mỗi khi thêm/sửa file JS, CSS, HTML hoặc asset, **bắt buộc** cập nhật cache `sw.js` trước khi commit:
```bash
node test-sw-precache.js --fix
```

---

## 3. Cách thêm bài học / kỹ năng / tài nguyên

1. **Kỹ năng chuẩn (`skills.js`):** Mọi bài học gắn 1–3 `skill id` từ `SKILLS_CATALOG` (31 kỹ năng chuẩn định nghĩa theo `PLAN.md` mục 5.1).
2. **Schema bài học (`activity.schema.json`):** Bài học mới trong `activities-data.js` cần tuân theo JSON Schema v2 (`id`, `title`, `ageTier`, `stage`, `theme`, `pillar`, `template`, `skills[]`, `prerequisites[]`, `difficulty`, `estimatedMinutes`, `reviewed`) và vượt qua:
   ```bash
   node test-activity-schema.js
   ```
3. **Tài nguyên & bản quyền (`ASSETS.md`):** Mọi font, hình ảnh, âm thanh mới cần được ghi rõ nguồn gốc và giấy phép vào `ASSETS.md` (chưa xác minh → ghi `UNVERIFIED`, không đoán).
4. **Quy ước UX & sư phạm:** Tuân thủ `AGENTS.md` (vùng chạm ≥ 64px, không phạt khi sai, sao chỉ tăng, không ép tô chữ, chạy tốt offline).

---

## 4. Cách deploy (Netlify & GitHub Pages)

- **Netlify (khuyến nghị):** Repo đã cấu hình sẵn `netlify.toml` (`publish = "."`, `functions = "netlify/functions"`, CSP & HTTP security headers, cache `sw.js` & `index.html` `max-age=0, must-revalidate`). Chỉ cần kết nối repo với Netlify và deploy trực tiếp từ nhánh `main` (không cần lệnh build).
- **GitHub Pages / Static host:** Toàn bộ ứng dụng là file tĩnh nên có thể phục vụ trực tiếp từ thư mục gốc (lưu ý đường dẫn audio tương đối `audio/...`).

---

## 5. Tài liệu dự án

- [AGENTS.md](AGENTS.md) — Luật bắt buộc, ràng buộc kỹ thuật và quy trình làm việc.
- [PLAN.md](PLAN.md) — Lộ trình sư phạm 6 chặng, bộ máy học và thiết kế hệ thống.
- [todo.md](todo.md) — Danh sách task theo phase và nhật ký tiến độ.
- [ASSETS.md](ASSETS.md) — Kiểm kê nguồn gốc và giấy phép tài nguyên.
- [CHANGELOG.md](CHANGELOG.md) — Lịch sử thay đổi.
