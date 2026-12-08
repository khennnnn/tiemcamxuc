## 2026-12-09 — Typography refresh

- Khôi phục Manrope cho tiêu đề và nhận diện thương hiệu.
- Giữ Be Vietnam Pro cho nội dung tiếng Việt và Lora cho trích dẫn sách.
- Tinh chỉnh tracking, line-height và khả năng cân dòng của tiêu đề/trích dẫn.
- Dùng `font-display=swap` cùng preconnect; vẫn có font fallback khi ngoại tuyến.

# Nhật ký thay đổi

## 1.0.1 — Sửa lỗi triển khai GitHub Pages

- Đưa CSS và JavaScript trở lại trực tiếp trong `index.html` ở thư mục gốc để tránh lỗi trang trắng/không định dạng khi upload thiếu thư mục `css/` hoặc `js/`.
- Giữ bản mã nguồn tách file trong `source/` để dễ chỉnh sửa.
- Thêm `build.py` để tái tạo bản `index.html` độc lập sau khi chỉnh sửa source.
- Cập nhật README với hướng dẫn upload đúng cấp thư mục và làm mới cache.

## 1.0.0 — Bản chuẩn bị phát hành GitHub

- Bổ sung README, MIT License, `.nojekyll` và ảnh xem trước SVG.
- Thu gọn header cho màn hình 320–360px và đồng bộ màu thanh trình duyệt khi đổi theme.
- Dùng Be Vietnam Pro làm font tiêu đề, bỏ tải Manrope không còn cần thiết.
- Chuyển 4 mục trích dẫn bị nêu trong báo cáo trước đó (70, 81, 82, 92) về nguồn nội bộ để tránh gán nguồn sách chưa xác minh.
- Mở rộng kho quẻ vui lên 24 mục và lời vui lên 32 mục.
- Chuẩn hóa alias nốt nhạc `Gb4`, `Db3`, `Db4`.
- Giới hạn vòng quay còn tối đa 20 lát hiển thị nhưng kết quả vẫn được chọn từ toàn bộ danh sách.
