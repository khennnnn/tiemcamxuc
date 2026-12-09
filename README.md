# Tiệm Cảm Xúc — Bản tối ưu cho GitHub Pages

Gói này giữ kiến trúc một tệp HTML để GitHub Pages triển khai đơn giản, đồng thời bổ sung các tệp nhỏ phục vụ PWA và chia sẻ mạng xã hội.

## Cấu trúc cần có trong repository

```text
/ (thư mục gốc của repository)
├── index.html
├── manifest.webmanifest
├── sw.js
└── assets/
    ├── icon-192.png
    ├── icon-512.png
    ├── icon-512-maskable.png
    └── social-preview.png
```

## Cách cập nhật website

1. Tải và giải nén gói ZIP.
2. Sao chép **toàn bộ nội dung bên trong thư mục `tiemcamxuc`** vào thư mục gốc repository GitHub đang dùng để xuất bản trang `khennnnn.github.io/tiemcamxuc/`.
3. Cho phép ghi đè `index.html` cũ và thêm `manifest.webmanifest`, `sw.js` cùng thư mục `assets/`.
4. Commit và push lên nhánh/thư mục mà GitHub Pages đang xuất bản (thường là `main` và `/root`).
5. Sau khi GitHub Pages hoàn tất triển khai, mở lại `https://khennnnn.github.io/tiemcamxuc/` và tải lại trang.

**Lưu ý:** Không chỉ tải riêng `index.html` nếu muốn có cài đặt PWA, hoạt động ngoại tuyến và ảnh xem trước khi chia sẻ. Các tệp manifest, service worker và thư mục `assets/` cũng phải được tải lên đúng vị trí như sơ đồ.

## Những nội dung đã cải thiện

- Sửa URL canonical, Open Graph và Twitter Card theo domain/repository thực tế; ảnh chia sẻ PNG 1200×630.
- Sửa trạng thái bánh xe sau khi quay với danh sách nhiều hơn 20 món; giữ mẫu 20 lát có chứa kết quả và làm mới snapshot khi danh sách bị chỉnh sửa.
- Cho phép `showToast()` nhận thời lượng hiển thị tùy chỉnh.
- Giữ màu chữ trắng đậm của nút đỏ qua các màn chơi và khi đặt lại.
- Tăng khả năng nhìn thấy hiệu ứng lửa trên hai giao diện sáng.
- Đồng bộ điều hướng với URL hash để hỗ trợ liên kết trực tiếp và Back/Forward.
- Bổ sung tên truy cập cho các nút biểu tượng, trạng thái thông báo trực tiếp cho kết quả vòng quay, và nhóm tính năng Trang chủ theo chủ đề.
- Bộ lập lịch nhạc dùng Worker nội tuyến khi được hỗ trợ, có fallback và bỏ qua nốt đã trễ để tránh phát dồn khi quay lại tab.
- Pomodoro có tùy chọn thông báo trình duyệt, chỉ kích hoạt sau khi người dùng chủ động cho phép.
- Công cụ quy đổi xử lý đúng giá 0/ô trống và mức thu nhập không hợp lệ.
- Làm rõ nguồn của các câu chiêm nghiệm do Tiệm tự viết và ghi chú câu danh ngôn thường được gán cho Maya Angelou là bản phỏng theo.
- Bổ sung cảnh báo vui khi chọn mức hài hước cao cho Sếp/Thầy cô.
- Thêm manifest, biểu tượng PWA và service worker để lưu bộ khung ứng dụng sau lần truy cập trực tuyến đầu tiên.
- Gộp các khai báo CSS `body` và `.theme-heading` bị lặp mà vẫn giữ các ghi đè responsive/chủ đề cần thiết.

## Ghi chú về tính năng trình duyệt

- Thông báo Pomodoro cần trang HTTPS và quyền thông báo do người dùng cấp. Thông báo được tạo khi trang vẫn đang mở và bộ đếm đang chạy; đây không phải thông báo đẩy máy chủ và không bảo đảm chạy sau khi đóng hoàn toàn tab/trình duyệt.
- PWA/service worker chỉ hoạt động trên HTTPS (GitHub Pages đáp ứng điều kiện này). Bộ khung ứng dụng được cache sau lần tải trực tuyến thành công đầu tiên.
- Google Fonts vẫn được tải khi có mạng; khi ngoại tuyến, giao diện dùng font dự phòng cài sẵn trên thiết bị.
- Sau khi cập nhật, trình duyệt có thể còn cache cũ trong một lúc. Hãy tải lại trang; nếu vẫn thấy bản cũ, cập nhật/xóa cache service worker của site trong phần cài đặt trình duyệt.
- Mạng xã hội có thể lưu cache ảnh xem trước. Nếu ảnh cũ vẫn hiện, cần yêu cầu nền tảng làm mới cache URL chia sẻ.

## Kiểm tra đã thực hiện

- Kiểm tra cú pháp JavaScript bằng `node --check`.
- Phân tích cú pháp CSS, kiểm tra cấu trúc HTML, ID trùng, `aria-controls` thiếu đích và tài nguyên cục bộ bị thiếu.
- Kiểm tra JSON manifest và kích thước ảnh biểu tượng/ảnh chia sẻ.

Các kiểm tra trên là kiểm tra tĩnh. Cần kiểm tra thao tác thực tế trên trình duyệt/điện thoại sau khi triển khai lên GitHub Pages.
