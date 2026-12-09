# Tiệm Cảm Xúc (v13)

Ứng dụng web một tệp (single-file HTML + PWA) giúp tập trung học tập cùng Pomodoro, nghe nhạc tổng hợp bằng Web Audio API, chăm sóc cảm xúc và giải trí nhẹ.

## Cấu trúc thư mục gốc trên GitHub Pages

```text
/
├── index.html
├── manifest.webmanifest
├── sw.js
├── offline.html
├── README.md
└── assets/
    ├── icon-192.png
    ├── icon-512.png
    ├── icon-512-maskable.png
    └── social-preview.png
```

## Cách cập nhật GitHub Pages

1. Giải nén gói `tiem-cam-xuc-v13.zip`.
2. Tải toàn bộ tệp bên trong lên thư mục gốc repository `khennnnn/tiemcamxuc` và cho phép ghi đè `index.html`, `sw.js`, `manifest.webmanifest`, `offline.html`, `README.md`.
3. Giữ nguyên thư mục `assets/` hiện có trên repository.
4. Commit và mở `https://khennnnn.github.io/tiemcamxuc/`. Nếu trình duyệt đang giữ bản cũ, bấm **Cập nhật** ở banner hoặc tải lại mạnh (`Ctrl + Shift + R`).

## Tính năng chính

- **4 không gian giao diện + hiệu ứng đa tầng 60fps:** Đêm Đom Đóm (`firefly`), Quán Cà Phê Giấy (`paper`), Cửa Sổ Mưa (`rain`), Gió Hoa Anh Đào (`sakura`), kèm nút `🪄` chuyển nhanh 3 mức hiệu ứng (*Rực rỡ / Dịu nhẹ / Tĩnh*).
- **Không gian âm thanh (Web Audio Engine):** 14 phong cách nhạc biến tấu ngẫu hứng + 10 lớp âm thanh môi trường phối độc lập, có Media Session API, giữ phiên âm thanh khi chuyển tab di động và hồi sinh `AudioContext` tự động.
- **Góc Học Pomodoro:** Đồng hồ Tập trung / Học sâu / Nghỉ ngắn / Nghỉ dài / Tùy chỉnh, chế độ Zen toàn màn hình, đồng bộ thời gian thực khi mở lại trang, thống kê phiên trong ngày và danh sách việc cần làm.
- **Trang chủ & Tủ sách yêu thích:** 120 trích dẫn theo chủ đề, hỗ trợ lưu vào Tủ sách cục bộ.
- **Hôm Nay Ăn Gì?:** Vòng quay DPR sắc nét với 72 món theo danh mục, hỗ trợ tìm nhanh, thêm/xóa từng món, xóa hết và khôi phục mặc định.
- **Góc Chữa Lành & Xả Stress:** Hít thở 4-7-8 / 4-4-4-4, Lọ Biết Ơn, Lò Đốt Nỗi Buồn (không lưu dữ liệu), Bóp Bóng Khí và Đàn Chill chơi bằng cảm ứng hoặc bàn phím.
- **Quẻ Hôm Nay & Tạp Hóa Vui Nhộn:** 40 quẻ lật bài 3D, 50 lời vui đổi gió, Nút Đỏ Cấm Bấm và Soi Giá Chốt Đơn.
- **Sao lưu & PWA ngoại tuyến:** Xuất/nhập toàn bộ dữ liệu cá nhân dạng JSON, hỗ trợ cài đặt PWA và hoạt động ngoại tuyến.

## Thay đổi ở bản v13

- Gỡ bỏ hoàn toàn mục **Văn Mẫu Hủy Kèo** (giao diện, dữ liệu và hàm xử lý) giúp giảm đáng kể dung lượng tệp.
- Sửa lỗi cú pháp xuống dòng trong Web Worker của bộ lập lịch nhạc (`startSchedulerClock()`).
- Vá các lớp CSS bị thiếu (`p-2`, `opacity-25`, sửa `-top-3.5` → `-top-3`, `pb-0.5` → `pb-1`) và dọn sạch các lớp utility dư thừa không sử dụng.
- Bỏ `filter: blur(28px)` trên lớp nền cố định `body::after` để giảm tải GPU trên thiết bị di động.
- Tối ưu vòng quay không vẽ lại canvas khi gõ ô tìm món, chống dội phím khi nhấn giữ trên Đàn Chill, chống gọi kép đánh thức âm thanh trên màn hình cảm ứng, đồng bộ trạng thái nút danh mục món, mức hiệu ứng nền (`fxLevel`) và tham số âm thanh đang phát ngay lập tức khi khôi phục JSON.
- Nâng cấp `sw.js` lên `v13` với `cache: 'no-cache'` cho `CORE_SHELL` và chặn ghi đè nhầm `index.html` bằng `offline.html`.
