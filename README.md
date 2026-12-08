# Tiệm Cảm Xúc 🌙

Một không gian web nhỏ để học tập, thư giãn và nạp lại năng lượng. Ứng dụng chạy trực tiếp trên trình duyệt, không cần backend hay tài khoản.

## Bắt đầu nhanh

**GitHub Pages sử dụng trực tiếp `index.html` ở thư mục gốc.** Tệp này đã nhúng đầy đủ CSS và JavaScript, vì vậy trang vẫn hiển thị đúng ngay cả khi bạn chỉ tải riêng `index.html` lên GitHub. Để có đầy đủ tài liệu và ảnh xem trước, hãy tải toàn bộ repository.

### Đăng lên GitHub Pages

1. Tạo repository, ví dụ `tiem-cam-xuc`.
2. Upload `index.html` và các tệp/thư mục còn lại vào **thư mục gốc** của nhánh `main` (không upload nguyên thư mục cha lồng thêm một cấp).
3. Vào **Settings → Pages**.
4. Trong **Build and deployment**, chọn **Deploy from a branch**.
5. Chọn branch `main`, thư mục `/ (root)`, rồi nhấn **Save**.
6. Mở trang Pages được cấp. Nếu trang vẫn hiện phiên bản cũ, thử tải lại cứng bằng `Ctrl + Shift + R` (Windows/Linux) hoặc `Cmd + Shift + R` (macOS).

URL dự kiến: `https://YOUR-GITHUB-USERNAME.github.io/tiem-cam-xuc/`.

Sau khi tạo repository, thay `YOUR-GITHUB-USERNAME` trong các thẻ `og:url` và `og:image` của `index.html` bằng username thật; nếu tên repository khác `tiem-cam-xuc`, sửa đường dẫn tương ứng.

## Tính năng

- **4 không gian giao diện:** Đêm Đom Đóm, Quán Cà Phê Giấy, Cửa Sổ Mưa và Gió Hoa Anh Đào.
- **Góc học Pomodoro:** bộ đếm tập trung/nghỉ, tự động nối phiên và chế độ Zen.
- **Phòng nhạc Lo-Fi:** 8 không gian nhạc tự tạo bằng Web Audio API; âm thanh môi trường và Kalimba.
- **Vòng quay ăn gì:** danh sách món tùy chỉnh; nếu có trên 20 món, chỉ 20 lát được vẽ để dễ đọc nhưng kết quả vẫn được chọn từ toàn bộ danh sách.
- **Góc chữa lành & giải trí:** câu nhắc dịu dàng, quẻ vui, lời vui, lọ biết ơn và tiện ích nhỏ.
- **Sao lưu/khôi phục:** xuất dữ liệu cá nhân thành JSON và nhập lại khi cần.

## Chỉnh sửa mã nguồn

Các tệp dễ bảo trì nằm trong `source/`:

```text
source/
├── index.html
├── css/styles.css
└── js/app.js
```

Sau khi sửa các tệp trong `source/`, chạy lệnh sau ở thư mục gốc để cập nhật `index.html` dùng cho GitHub Pages:

```bash
python3 build.py
```

`build.py` chỉ dùng thư viện chuẩn của Python, không cần cài package. Nếu không chỉnh sửa mã nguồn, bạn không cần chạy lệnh build.

## Chạy thử trên máy

Có thể mở trực tiếp `index.html`, hoặc chạy server tĩnh:

```bash
python3 -m http.server 8000
```

Sau đó truy cập `http://localhost:8000`.

## Phông chữ & phong cách chữ

Giao diện dùng ba họ font theo vai trò để tạo phân cấp thị giác nhất quán:

- **Be Vietnam Pro** cho nội dung, nút bấm và các đoạn văn cần đọc lâu; ưu tiên độ rõ của dấu tiếng Việt.
- **Manrope** cho tiêu đề và tên thương hiệu; tạo nét hiện đại, gọn và nổi bật hơn.
- **Lora** cho trích dẫn sách; giữ nét serif mềm, giàu cảm xúc và dễ phân biệt với phần giao diện.

Google Fonts dùng `display=swap` và được khai báo `preconnect` để giảm độ trễ khi tải. Khi ngoại tuyến hoặc font không tải được, trình duyệt tự chuyển sang font dự phòng tương thích.

## Quyền riêng tư & dữ liệu

Ứng dụng không cần máy chủ, không yêu cầu đăng nhập và không gửi dữ liệu ứng dụng đến backend. Các tùy chỉnh và ghi chú được lưu bằng `localStorage` trên trình duyệt đang sử dụng. Dữ liệu không tự đồng bộ giữa các thiết bị/trình duyệt; hãy dùng **Sao lưu dữ liệu** trước khi đổi máy hoặc xóa dữ liệu trình duyệt.

Google Fonts được tải từ Google khi có kết nối mạng để hiển thị đúng kiểu chữ. Khi ngoại tuyến, ứng dụng dùng font dự phòng. Các tính năng chính chạy phía trình duyệt.

## Trợ năng & hiệu năng

- Hỗ trợ `prefers-reduced-motion` và tạm dừng hiệu ứng nền khi tab không hiển thị.
- Có nhãn ARIA cho các khu vực tương tác, thông báo trạng thái và hộp thoại.
- Giao diện thích ứng với điện thoại; header được tinh chỉnh cho màn hình hẹp 320–360px.
- Bản `index.html` phát hành đã nhúng CSS/JavaScript, không phụ thuộc đường dẫn tệp nội bộ hoặc CDN Tailwind.

## Ghi chú về kho trích dẫn

Bản đánh giá trước đó chỉ ra một số câu trong `BOOK_QUOTES` có thể là câu diễn giải hoặc bị gán nhầm nguồn. Bản này chuyển 4 mục được nêu đích danh (ID 70, 81, 82 và 92) về nhãn **Sổ Tay Chiêm Nghiệm • Tiệm Cảm Xúc**, tránh tiếp tục khẳng định nguồn sách chưa được xác minh. Những mục còn lại vẫn cần được đối chiếu với đúng ấn bản/bản dịch trước khi giới thiệu là trích dẫn nguyên văn đã kiểm chứng.

Quẻ vui và lời vui được mở rộng thành 24 và 32 mục; nội dung chỉ nhằm giải trí, không phải dự báo hay lời khuyên chuyên môn.

## Giấy phép

Dự án phát hành theo giấy phép MIT. Xem [LICENSE](LICENSE).
