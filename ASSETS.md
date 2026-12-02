# ASSETS.md — Kiểm kê nguồn gốc và giấy phép tài nguyên

Cập nhật lần cuối: 2026-12-02 (task P0-12).

## Quy ước kiểm toán

- `VERIFIED`: có bằng chứng trực tiếp trong repo xác định được nguồn gốc hoặc giấy phép.
- `UNVERIFIED`: repo không chứa bằng chứng trực tiếp đủ để xác nhận. Trạng thái này không có nghĩa tài nguyên chắc chắn vi phạm; chỉ có nghĩa chưa đủ hồ sơ để phát hành công khai một cách tự tin.
- Tên file, nội dung hình, mô tả trong changelog hoặc việc một tác phẩm là truyện dân gian không tự chứng minh quyền sử dụng bản chuyển thể, bản ghi âm hay hình minh họa.
- Phạm vi kiểm tra: file đang được Git theo dõi trên nhánh `feat/P0-12-assets-audit`; không tra cứu hoặc suy đoán từ nguồn ngoài repo.

## 1. Font

| Nhóm | Vị trí | Nguồn gốc và bằng chứng trong repo | Giấy phép |
|---|---|---|---|
| Baloo 2, weight 600 và 800 | `fonts/baloo2-600.woff2`, `fonts/baloo2-800.woff2` | `fonts/OFL.txt` ghi Copyright 2019 The Baloo 2 Project Authors và liên kết dự án EkType/Baloo2. `styles.css` khai báo hai file là Baloo 2. Nguồn gốc: **VERIFIED** theo hồ sơ đi kèm. | **VERIFIED — SIL Open Font License 1.1**, toàn văn nằm tại `fonts/OFL.txt`. |
| AnjaVN | `font-vn.ttf` | `styles.css` chỉ ánh xạ file sang tên `AnjaVN`; repo không có copyright, tác giả, URL nguồn hay license dành cho file này. Nguồn gốc: **UNVERIFIED**. | **UNVERIFIED**. `fonts/OFL.txt` ghi rõ cho Baloo 2 và không phải bằng chứng áp dụng cho file này. |
| HPTapViet | `font-tapviet.ttf` | `styles.css` chỉ ánh xạ file sang tên `HPTapViet`; không có hồ sơ nguồn/tác giả đi kèm. Nguồn gốc: **UNVERIFIED**. | **UNVERIFIED**. |
| HPCham | `font-tapviet-cham.ttf` | `styles.css` chỉ ánh xạ file sang tên `HPCham`; không có hồ sơ nguồn/tác giả đi kèm. Nguồn gốc: **UNVERIFIED**. | **UNVERIFIED**. |

## 2. Âm thanh và video âm thanh

| Nhóm | Vị trí | Nguồn gốc và bằng chứng trong repo | Giấy phép |
|---|---|---|---|
| Kho audio cục bộ | `audio/**/*.mp3`, `audio/**/*.webm`, ánh xạ tại `audio-map.js` | Repo có 5.106 file audio tại thời điểm kiểm toán. Tên file và mapping chứng minh cách app sử dụng, nhưng không tạo thành hồ sơ nguồn cho từng file. Nguồn gốc tổng thể: **UNVERIFIED**. | **UNVERIFIED** cho toàn bộ kho nếu xét như một gói phát hành. Chưa có manifest theo từng file hoặc văn bản license đi kèm. |
| Các batch VieNeu TTS/Tưởng Vy được ghi nhận | Các file được liệt kê trong `docs/new-audio-review.md`, `docs/vieneu-generation-plan.md` và các mapping liên quan trong `audio-map.js` | Tài liệu nội bộ ghi rõ các batch được sinh bằng VieNeu TTS (`vieneu-v4`, giọng Tưởng Vy); đây là bằng chứng về quy trình tạo trong repo. Nguồn tạo: **VERIFIED theo tài liệu nội bộ**, nhưng chưa có checksum/manifest bao phủ toàn bộ `audio/`. | **UNVERIFIED**. Repo không chứa điều khoản VieNeu hoặc văn bản cho phép phân phối lại output TTS. |
| Các batch CIT Voice Studio/Mai Anh được ghi nhận | File do các script trong `tools/` tạo và các file được code hiện tại tham chiếu | `server.js`, `netlify/functions/tts.js` và các script `tools/*cit*`/`tools/batch-generate-trucly.js` ghi Local CIT Voice Studio, giọng Mai Anh, tốc độ 0.9. Nguồn tạo của các batch đó: **VERIFIED theo code**, nhưng phạm vi từng file chưa có manifest hoàn chỉnh. | **UNVERIFIED**. Repo không chứa license/điều khoản của CIT Voice Studio, model, giọng hoặc quyền phân phối output. |
| Audio truyện từ máy chủ ngoài | URL `https://truyencotich.top/audio/stream/...` trong `stories-catalog.js` | Host nguồn được ghi trực tiếp trong URL: **VERIFIED** là `truyencotich.top`; các file này không nằm trong repo. | **UNVERIFIED**. Không có điều khoản cho phép nhúng/phát lại trong repo. |

Lưu ý: các mô tả mâu thuẫn về số lượng hoặc giọng đọc trong `app.js`, `todo.md`, `CHANGELOG.md` và tài liệu cũ không được dùng để mở rộng kết luận giấy phép. Cần manifest có checksum, công cụ sinh và license cho từng nhóm audio trước khi đổi trạng thái.

## 3. Ảnh nhúng trong JavaScript

| Nhóm | Vị trí | Nguồn gốc và bằng chứng trong repo | Giấy phép |
|---|---|---|---|
| Sprite/hình WebP dạng data URI | `img-core.js`, `img-s.js`, `img-o.js` | File chỉ chứa dữ liệu ảnh base64 và khóa tra cứu; không có tác giả, nguồn, prompt tạo, metadata hay manifest quyền sử dụng. Nguồn gốc: **UNVERIFIED**. | **UNVERIFIED**. |

## 4. Ảnh rời

| Nhóm | Vị trí | Nguồn gốc và bằng chứng trong repo | Giấy phép |
|---|---|---|---|
| Hình con vật và vật liên quan | `img/animals/*.png` | Không có source manifest, metadata tác giả hoặc file license đi kèm. Nguồn gốc: **UNVERIFIED**. | **UNVERIFIED**. |
| Huy hiệu trò chơi | `img/games/*.png` | Changelog mô tả quá trình tích hợp nhưng không cung cấp bằng chứng nguồn/quyền sử dụng trực tiếp. Nguồn gốc: **UNVERIFIED**. | **UNVERIFIED**. |
| Hình trang chủ và học chữ | `img/home/*.png` | Không có source manifest, prompt, tác giả hoặc file license đi kèm. Nguồn gốc: **UNVERIFIED**. | **UNVERIFIED**. |
| Sticker | `img/stickers/*.png` | Không có source manifest, tác giả hoặc file license đi kèm. Nguồn gốc: **UNVERIFIED**. | **UNVERIFIED**. |
| Hình đếm và từ vựng | `img/vocab/*.png` | Không có source manifest, tác giả hoặc file license đi kèm. Nguồn gốc: **UNVERIFIED**. | **UNVERIFIED**. |
| Nút quay lại | `img/btn_back_circle.png` | Không có source manifest, tác giả hoặc file license đi kèm. Nguồn gốc: **UNVERIFIED**. | **UNVERIFIED**. |
| Ảnh nền | `bg.webp` | Không có source manifest, tác giả hoặc file license đi kèm. Nguồn gốc: **UNVERIFIED**. | **UNVERIFIED**. |
| Icon PWA | `icon-192.png`, `icon-512.png` | `manifest.webmanifest` xác nhận mục đích sử dụng, không xác nhận tác giả hoặc nguồn. Nguồn gốc: **UNVERIFIED**. | **UNVERIFIED**. |

Thư mục `img/shapes/` không có file được kiểm kê tại thời điểm 2026-12-02.

## 5. Nội dung truyện

| Nhóm | Vị trí | Nguồn gốc và bằng chứng trong repo | Giấy phép |
|---|---|---|---|
| Nội dung truyện đóng gói trong app | `stories-data.js` | Header ghi “Tuyển chọn từ nguồn: truyencotich.top”. Đây là bằng chứng repo tự khai về nguồn tuyển chọn; không có tác giả bản chuyển thể, ngày lấy, URL theo từng truyện hoặc bản chấp thuận. Nguồn: **VERIFIED ở mức khai báo chung**, truy vết từng bản: **UNVERIFIED**. | **UNVERIFIED**. Không có giấy phép sao chép/chỉnh sửa/phân phối nội dung từ nguồn được nêu. |
| Danh mục truyện và audio ngoài | `stories-catalog.js` | 265 mục có URL trang và audio trỏ trực tiếp tới `truyencotich.top`, đủ xác định host nguồn. Nguồn host: **VERIFIED**. | **UNVERIFIED**. URL công khai không đồng nghĩa có giấy phép tái sử dụng hoặc nhúng. |

## 6. Việc cần bổ sung trước khi phát hành công khai

1. Tìm hồ sơ tác giả/nguồn và license cho ba font TTF; nếu không có, thay bằng font có giấy phép rõ ràng.
2. Lưu bản điều khoản áp dụng tại thời điểm tạo audio VieNeu/CIT và lập manifest checksum ánh xạ từng file tới công cụ, model/voice, ngày tạo và quyền phân phối.
3. Lập source manifest cho từng ảnh rời và từng khóa ảnh nhúng; với ảnh tự tạo, lưu prompt/công cụ/ngày tạo và điều khoản output áp dụng.
4. Có văn bản cho phép dùng nội dung/audio từ `truyencotich.top`, hoặc thay bằng nội dung có nguồn và license rõ ràng.

