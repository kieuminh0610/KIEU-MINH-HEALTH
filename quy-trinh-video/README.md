# Quy trình video sức khỏe: Facebook, TikTok, YouTube

Một video dọc 1080x1920, dài 60 giây, dùng cho cả ba nền tảng. Mỗi nền tảng có lời đăng riêng. Không bài nào được đăng khi chủ kênh chưa duyệt đúng bản đó.

## Các bước

1. **Bối cảnh:** đọc `ghi-chu/` và `noi-dung/NHAT_KY.md` trong repo này; xong việc thì ghi kết quả và điều cần nhớ trở lại đó.
2. **Nội dung:** chọn chủ đề, kiểm chứng nguồn, viết bài.
3. **Bài hát:** viết lời, chọn kiểu nhạc cho từng đoạn trong `bai-hat.json`.
4. **Hình:** vẽ cảnh trong `canh.js`, chuyển cảnh theo nhịp nhạc.
5. **Dựng:** `python3 khung/lam_video.py <thư mục video>`
6. **Kiểm tra:** `python3 khung/kiem_tra.py <thư mục video>`
7. **Duyệt:** chủ kênh xem video và ba lời đăng rồi mới ghi duyệt. Sửa bất cứ gì sau đó thì phải duyệt lại.
8. **Đăng:** qua Buffer, lên ba kênh.

## Ba kiểu nhạc

| Kiểu | Cảm giác | Hợp với |
|---|---|---|
| `phim` | Đàn phím, dàn dây, trống lớn; mức 1 lắng, mức 3 dồn dập | Mở bài, đoạn cảm xúc, lưu ý an toàn |
| `san` | Nhạc sàn, trống dồn đều, mạnh mẽ | Cao trào, chủ đề vận động |
| `moc` | Đàn mộc nhẹ | Chủ đề gia đình, giấc ngủ, bữa ăn |

Một bài ghép được nhiều kiểu. Nhạc do mã trong `khung/nhac.py` tạo ra, không lấy mẫu từ bản nhạc nào có sẵn.

## Giọng hát

Khung chưa tạo được giọng hát tiếng Việt. Đặt một trong hai file vào thư mục video rồi chạy lại với `--nhanh`:

- `giong-hat.mp3`: bản tự thu, chỉ có giọng, hát theo `xuat/nhac-nen.wav`.
- `bai-hat-hoan-chinh.mp3`: bài đã có cả giọng và nhạc, có quyền dùng cho mục đích thương mại.

## Cài đặt

Cần Python 3 với numpy, Node.js với Playwright và Chromium, ffmpeg. Trong thư mục này chạy `npm install` một lần để lấy phông chữ.

Video mẫu: `mau/di-bo-sau-an/` (bản nháp, chưa duyệt, chưa đăng).
Video ngắn 30 giây, chỉ nhạc và chữ: `mau/du-rau-moi-ngay/` (bản nháp). Để `loi` trống và ghi nốt vào `giai_dieu` thì có giai điệu mà không hiện phụ đề.
