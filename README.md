# Tiệm Cảm Xúc — Bản hoàn thiện & tối ưu

Bản này tiếp tục giữ cấu trúc HTML một tệp để GitHub Pages triển khai đơn giản, đồng thời hoàn thiện lưu dữ liệu cục bộ, Pomodoro, trải nghiệm di động, Tủ sách yêu thích và PWA ngoại tuyến.

## Cấu trúc repository

Các tệp cần nằm trực tiếp ở thư mục gốc của repository:

```text
/
├── index.html
├── manifest.webmanifest
├── sw.js
├── offline.html
└── assets/
    ├── icon-192.png
    ├── icon-512.png
    ├── icon-512-maskable.png
    └── social-preview.png
```

Giữ nguyên các tệp dự án không liên quan như `LICENSE`, `CHANGELOG.md` và `build.py` nếu repository đang có.

## Cách cập nhật GitHub Pages

1. Tải gói ZIP và giải nén.
2. Mở thư mục đã giải nén; chọn toàn bộ **nội dung bên trong gói**, không upload một thư mục ZIP lồng vào repository.
3. Upload vào thư mục gốc repository `khennnnn/tiemcamxuc`.
4. Cho phép ghi đè `index.html`, `manifest.webmanifest`, `sw.js`, `README.md`; thêm `offline.html` và cập nhật thư mục `assets/`.
5. Commit changes. Không cần xóa `LICENSE`, `CHANGELOG.md`, `build.py` hoặc các bản ảnh cũ nằm nhầm ở thư mục gốc (các bản ảnh đó không được mã nguồn sử dụng).
6. Mở `https://khennnnn.github.io/tiemcamxuc/` và tải lại trang. Nếu trình duyệt đang giữ bản cũ, dùng `Ctrl + Shift + R` hoặc chọn nút **Cập nhật** trong thông báo của ứng dụng.

## Những cải thiện trong bản này

### Lưu dữ liệu và Pomodoro

- Pomodoro lưu chế độ, thời lượng còn lại, mốc kết thúc tuyệt đối và số phiên đã hoàn thành.
- Khi mở lại trang, đồng hồ khôi phục theo thời gian thực; nếu phiên hết hạn trong lúc đóng tab/trình duyệt, ứng dụng đồng bộ các chặng đã qua khi người dùng quay lại.
- Có bộ đếm nhẹ số phiên tập trung hoàn thành trong ngày; ngày được tính theo múi giờ cục bộ của thiết bị.
- Ghi nhớ công việc đang chọn, danh sách việc, chủ đề giao diện và các tuỳ chọn phòng nhạc (bài nhạc, âm lượng, chế độ băng cassette, tự chuyển bài và mức âm lượng từng lớp âm thanh).
- Tệp sao lưu JSON phiên bản 4 có thêm trạng thái Pomodoro, thống kê trong ngày, tuỳ chọn âm thanh, công việc đang chọn và danh sách câu trích dẫn yêu thích.
- Dữ liệu cá nhân vẫn lưu trong bộ nhớ cục bộ của trình duyệt trên từng thiết bị; không tự đồng bộ lên máy chủ. Hãy xuất tệp sao lưu để chuyển dữ liệu sang thiết bị khác hoặc giữ bản dự phòng.

### Tủ sách yêu thích

- Lưu/bỏ lưu câu trích dẫn đang hiển thị trên Trang chủ.
- Mở Tủ sách để xem và bỏ lưu từng câu.
- Danh sách yêu thích được lưu cục bộ và đi kèm tệp sao lưu/khôi phục.

### Hiệu năng, tiếp cận và di động

- Tự giảm mật độ hạt, tỷ lệ điểm ảnh canvas và số hạt hiệu ứng trên thiết bị có tài nguyên hạn chế hoặc bật chế độ tiết kiệm dữ liệu.
- Tắt chuyển động nền và bỏ qua hoạt ảnh đốt giấy khi hệ điều hành bật `prefers-reduced-motion`.
- Giảm một số hiệu ứng blur/hover nặng trên cấu hình thấp.
- Bổ sung nhãn truy cập còn thiếu cho trường nhập liệu và thanh âm lượng; modal Tủ sách hỗ trợ Escape, bẫy focus và trả focus về nút mở.
- Sửa quy tắc CSS `font: inherit` dư thừa ghi đè các lớp `font-bold`/`font-extrabold`, giúp độ đậm chữ trên các nút hiển thị đúng thiết kế ở cả bốn chủ đề.
- Rà soát bố cục ở chiều rộng 320px, 390px và màn hình desktop; không còn tràn ngang ở các kích thước kiểm thử.

### PWA và ngoại tuyến

- `manifest.webmanifest` có biểu tượng, lối tắt Pomodoro/Chữa lành/Vòng quay.
- `sw.js` cache bộ khung ứng dụng, ảnh biểu tượng và ảnh chia sẻ; điều hướng dùng network-first và mở bản ứng dụng đã cache khi ngoại tuyến.
- Google Fonts được cache khi service worker bắt được yêu cầu tải font thành công; giao diện vẫn có font hệ thống dự phòng.
- Có trang `offline.html` dự phòng và thông báo cập nhật phiên bản mới để người dùng chủ động cập nhật thay vì tự tải lại đột ngột.

### Các sửa lỗi/nâng cấp trước đó được giữ lại

- SEO canonical/Open Graph/Twitter Card dùng URL GitHub Pages thật và ảnh PNG 1200×630.
- Vòng quay giữ nguyên mẫu 20 lát có chứa món thắng sau khi dừng; thay đổi danh sách sẽ làm mới mẫu.
- `showToast()` hỗ trợ thời lượng tuỳ chỉnh.
- Giữ màu chữ nút đỏ, cải thiện hiệu ứng lửa trên giao diện sáng và tương phản chữ trên vòng quay.
- Điều hướng đồng bộ URL hash, hỗ trợ Back/Forward và chia sẻ trực tiếp từng góc.
- Công cụ quy đổi xử lý đúng giá trống/0 và mức thu nhập không hợp lệ.
- Giữ bộ lập lịch nhạc có cơ chế bỏ qua mốc phát đã trễ khi tab nền.

## Giới hạn cần biết

- Thông báo Pomodoro cần trang HTTPS và quyền do người dùng cấp. Đây là thông báo từ trang đang mở, không phải push notification máy chủ; không bảo đảm phát sau khi đóng hoàn toàn trình duyệt. Khi mở lại, đồng hồ sẽ tự đồng bộ theo thời gian đã trôi qua.
- PWA/service worker yêu cầu HTTPS; GitHub Pages đáp ứng điều kiện này. Bộ khung được cache sau khi service worker cài đặt thành công. Font trực tuyến được cache khi có yêu cầu tải font được service worker kiểm soát; lần mở offline đầu tiên trước khi cache hoàn tất có thể dùng font hệ thống.
- Dữ liệu lưu trong trình duyệt có thể bị xoá khi người dùng xoá dữ liệu website hoặc trình duyệt hết dung lượng. Nên xuất sao lưu định kỳ.
- Các thay đổi được giữ trong một tệp HTML để giảm rủi ro triển khai; chưa tách toàn bộ JavaScript thành ES Modules riêng. Việc tách module nên làm ở một đợt tái cấu trúc có kiểm thử riêng.

## Kiểm tra đã thực hiện

- `node --check` cho JavaScript nội tuyến và `sw.js`.
- Kiểm tra JSON manifest, cấu trúc HTML, ID trùng, tham chiếu ARIA và đường dẫn tài nguyên cục bộ.
- Kiểm tra thao tác bằng Chromium: khởi động/khôi phục Pomodoro, đếm phiên hết hạn, đồng bộ thời gian khi mở lại, lưu tuỳ chọn âm thanh và công việc đang chọn.
- Kiểm tra CSSOM trên Chromium, độ đậm nút và hiệu ứng nền ở cả bốn chủ đề; kiểm tra modal Tủ sách bằng bàn phím, trường hợp trình duyệt chặn LocalStorage và nội dung người dùng nhập để tránh chèn HTML.
- Kiểm tra vòng quay với danh sách trên 20 món, hiệu ứng ở chế độ giảm chuyển động, Tủ sách yêu thích, xuất/nhập sao lưu và điều hướng đủ 7 góc.
- Kiểm tra không tràn ngang ở 320px, 390px và desktop.
- Kiểm thử service worker bằng môi trường mô phỏng: cài cache, dọn cache cũ, claim client, nhận yêu cầu cập nhật, điều hướng online/offline và cache font.

Các kiểm tra tự động không thay thế hoàn toàn kiểm thử trên website sau khi GitHub Pages triển khai. Nên mở thử trên điện thoại thật, cấp quyền thông báo khi cần và kiểm tra PWA sau lần truy cập HTTPS đầu tiên.

## Sửa lỗi nháy khi đổi giao diện và tinh chỉnh âm thanh (09/12/2026)

- Giữ `color-scheme` của phần tử gốc ổn định, chỉ đổi color-scheme của vùng nội dung để tránh trình duyệt phải vẽ lại viewport khi đổi theme.
- Áp dụng theme đã lưu ngay trong `<head>` trước lần vẽ đầu tiên để tránh lóe theme mặc định khi tải lại trang.
- Giảm mạnh mật độ và âm lượng tiếng crackle của lớp ambience đĩa than; vẫn giữ texture cassette nhẹ.
- Khi chọn “Âm thanh Trong trẻo”, bỏ qua WaveShaper saturation và mở rộng dải lọc; chế độ Lo-Fi vẫn giữ saturation để tạo màu âm.
- Tăng phiên bản cache Service Worker lên v5 để trình duyệt nhận đúng `index.html` và tài nguyên mới.

Lưu ý: âm thanh được tổng hợp ngay trong trình duyệt. Nếu nghe tiếng lách tách, hãy kiểm tra lớp “Đĩa than lách tách”; đó là hiệu ứng cố ý, không phải tệp nhạc bị hỏng.

## Tối ưu hóa toàn diện & sửa lỗi kỹ thuật (09/12/2026 — bản v6)

- Bổ sung đầy đủ 13 lớp tiện ích CSS bị thiếu trong bản đóng gói (`bg-black/55`, `max-h-[88vh]`, `shadow-2xl`, `py-10`, `max-w-[112px]`, `sm:max-w-[145px]`, `sm:text-xl`, `sm:text-xs`, `md:px-6`, `inset-x-0`, `bottom-0`, `focus-visible:ring-*`).
- Giảm khoảng trống dư thừa bị cộng dồn giữa nội dung chính và footer; khóa cuộn trang nền khi mở modal Phòng nhạc, Tủ sách yêu thích hoặc Chế độ Zen.
- Tối ưu `AudioStudio`: cache sẵn buffer âm thanh môi trường theo từng lớp, điều biến LFO tương đối qua nút gain riêng cho sóng biển/gió rừng (tránh đảo pha khi âm lượng nhỏ) và giữ nguyên nút bài hát thay vì ghi đè DOM mỗi khi Play/Pause.
- Ngừng ghi `localStorage` mỗi giây khi chạy Pomodoro; đồng nhất toàn bộ thao tác lưu trữ cục bộ qua `safeStorageRead()`/`safeStorageWrite()`.
- Bỏ `shadowBlur` nặng trong Lò Đốt Nỗi Buồn (thay bằng hào quang 2 lớp nhẹ trên GPU) và sửa chế độ hòa trộn để hạt lửa hiển thị rõ trên cả giao diện sáng (`paper`, `sakura`).
- Chuyển lưới nút giả màn 5 trò Nút Đỏ sang CSS Grid tự co giãn, bổ sung `aria-expanded` cho bảng tùy chỉnh Pomodoro và tôn trọng `prefers-reduced-motion` ở Vòng quay chọn món.
- Nâng cấp `sw.js` lên v6: tách `CORE_SHELL` và `OPTIONAL_SHELL` để cài đặt bền bỉ, đồng nhất cache khi làm mới tài nguyên nền, hỗ trợ kiểm thử PWA trên `localhost` qua `window.isSecureContext`, và đồng bộ 4 chủ đề giao diện cho `offline.html`.

## Sửa dứt điểm lỗi nháy nền trắng khi đổi chủ đề (09/12/2026 — bản v7)

- Giới hạn `color-scheme: light` chỉ áp dụng cho các phần tử nhập liệu (`input`, `select`, `textarea`, `option`) thay vì cả `body`, đồng thời đổi `overflow-x: hidden` sang `overflow-x: clip` để tránh trình duyệt dựng lại khung vẽ viewport màu trắng.
- Loại bỏ xung đột giữa `background-attachment: fixed`, `transition: background-color` trên `html`/`body` và `background` gradient trên `.surface-card`.
- Tích hợp View Transitions API để chuyển cảnh cross-fade mượt mà khi đổi theme (có cơ chế khóa transition 1 khung hình làm dự phòng cho trình duyệt cũ và bỏ qua hiệu ứng thừa lúc khởi tạo).
- Nâng phiên bản cache Service Worker lên `v7` để trình duyệt cập nhật ngay `index.html` mới.

## Tinh chỉnh thị giác, xóa viền dày & dọn sạch mã nguồn (09/12/2026 — bản v8)

- **Làm dịu 2 chủ đề sáng (`paper` Cà Phê Giấy & `sakura` Gió Hoa Anh Đào):** hạ độ chói nền và thẻ sang tông ấm/phấn mờ dịu (`#ebe2d3` / `#f5efe4` và `#efe2e7` / `#f7eff2`), bỏ lớp trộn trắng và `backdrop-filter` lồng nhau trên giao diện sáng, tăng độ tương phản chữ phụ, chữ mờ và chữ điểm nhấn (`>= 6.2:1`), đồng thời chỉnh màu phím Đàn Chill và bóng khí rõ nét hơn.
- **Loại bỏ viền bao quanh dày khi chọn mục / ô nhập liệu:** xóa toàn bộ `outline: 2px/3px` lệch khung từng đè lên nhãn; tạo lớp `.field-input` đồng nhất bo góc và nền cho mọi ô nhập/chọn, tách khoảng cách nhãn rõ ràng (`flex-col gap-1.5`), chỉ hiện viền siêu mảnh `1px` ôm sát khi focus hoặc điều hướng bằng bàn phím.
- **Dọn gọn & tối ưu mượt mà:** tái cấu trúc phần Custom CSS gọn gàng không trùng lặp media query, chỉ bật `will-change` trong lúc chuyển tab, gộp và debounce sự kiện `resize`, đồng bộ `offline.html` theo bảng màu mới và nâng Service Worker lên `v8`.

## Tối ưu hóa không gian Header, Mini-Player & vá lỗi responsive (09/12/2026 — bản v9)

- **Vá lỗi `.hidden { display: none !important; }`:** gỡ quy tắc unlayered ghi đè các lớp hiển thị responsive (`sm:flex`, `sm:block`, `md:flex`), khôi phục đồng hồ Pomodoro nhanh trên thanh trên cùng và hiển thị đúng trên mọi kích thước màn hình.
- **Header gọn 1 hàng trên Desktop (`56px`):** gộp logo, 7 mục điều hướng và cụm nút điều khiển vào một hàng duy nhất ở màn hình `>= 1080px`; thêm hiệu ứng kính mờ (`backdrop-filter: blur(16px)`) cùng độ đục cao hơn (và nền đặc ở chế độ `lite`) để chấm dứt tình trạng lộ chữ nội dung khi cuộn trang.
- **Mini-Player nổi gọn góc phải:** bỏ hoàn toàn dải thanh ngang tối kín đáy màn hình, giảm chiều cao pill và khoảng đệm đáy trang; mở nút thu gọn (`▾`) cho cả PC lẫn di động, lưu trạng thái thu gọn vào `localStorage` và thêm dấu chấm báo đang phát trên nút tròn thu gọn.
- **Tinh gọn mã nguồn:** gộp sự kiện `pagehide` trùng lặp trong `AudioStudio`, nhân tỷ lệ `devicePixelRatio` cho `confetti-canvas` sắc nét trên màn hình Retina, và nâng phiên bản cache Service Worker lên `v9`.

## Sắc nét hóa vòng quay, bổ sung hình ảnh minh họa, rà soát trích dẫn, quẻ & văn mẫu (09/12/2026 — bản v10)

- **Vòng quay “Hôm Nay Ăn Gì?” sắc nét ở mọi màn hình:** nâng DPR render tối thiểu lên `2x`–`3x` kèm `ResizeObserver` và vẽ lại khi webfont sẵn sàng; bỏ `shadowBlur` gây mờ chữ tiếng Việt, thay bằng viền chữ mảnh sắc cạnh (`strokeText`), ánh sáng hướng tâm, viền ngoài có chốt sáng và khung đĩa minh họa cho món trúng; mở rộng kho món lên **72 món ăn & đồ uống** (giữ nguyên toàn bộ tính năng thêm/xóa/lọc/khôi phục).
- **Thêm hình ảnh minh họa vector (SVG nội tuyến):** bổ sung tranh minh họa ấm áp trên Trang chủ (trăng, tách trà, sách mở tự hòa màu theo 4 chủ đề) và họa tiết thiên văn / khung góc cổ điển cho cả 2 mặt lá bài Quẻ Hôm Nay — nhẹ, sắc nét và chạy 100% ngoại tuyến.
- **Rà soát & bổ sung kho trích dẫn (`BOOK_QUOTES`):** kiểm tra toàn bộ 96 câu cũ, sửa các câu trích gán nhầm sách/tác giả (*Mắt Biếc*, *Đi Tìm Lẽ Sống*, *Rừng Na Uy*, *Kafka Bên Bờ Biển*, *Khi Hơi Thở Hóa Thinh Không*, *Tuổi Trẻ Đáng Giá Bao Nhiêu*…), tách bạch trung thực các câu của *Tiệm Cảm Xúc*, đồng thời bổ sung lên **120 trích dẫn** kèm nhãn chủ đề (`Văn học`, `Chữa lành`, `Sống chậm`, `Trưởng thành`, `Cảm hứng`).
- **Mở rộng Quẻ Hôm Nay & Lời Vui Đổi Gió:** nâng kho Quẻ từ 24 lên **40 quẻ** (bổ sung thêm mục **Giờ đẹp** trên lá bài và cơ chế rút không trùng lặp), nâng Lời Vui Đổi Gió lên **50 câu** có duyên, gần gũi.
- **Nâng cấp Văn Mẫu Hủy Kèo thực tế & đúng vai vế:** giữ nguyên đầy đủ 4 đối tượng, 4 tình huống và thanh chỉnh 1–10; viết lại toàn bộ thành **192 mẫu lời nhắn** tách riêng từng cặp `người nhận × tình huống × sắc thái`, chuẩn xưng hô (`em`/`anh-chị`/`thầy-cô`/`mình-bạn`), tự nhiên, duyên dáng và gửi thật được ngay.
- **Service Worker:** nâng cache lên `v10` để trình duyệt cập nhật trọn gói mới.

## Khôi phục & nâng cấp toàn diện hiệu ứng không gian đa tầng 60fps (09/12/2026 — bản v11)

- **Sửa nguyên nhân khiến hiệu ứng nền bị mờ/biến mất:**
  - Siết điều kiện kích hoạt chế độ `lite` (chỉ áp dụng cho máy thật sự yếu `<= 2GB RAM` / `<= 2 nhân CPU` thay vì ẩn hiệu ứng trên phần lớn laptop/điện thoại 4 nhân).
  - Nâng tầng nền `#atmosphere-canvas` lên `z-index: 2` (trên lớp hạt giấy `body::before`) và bổ sung tầng tiền cảnh mềm `#atmosphere-fg-canvas` (`z-index: 35`, `pointer-events: none`) để hiệu ứng không bị che khuất bởi các thẻ nội dung mà vẫn giữ độ dễ đọc.
  - Thêm nút **🪄 Hiệu ứng không gian** ngay trên thanh trên cùng (chuyển nhanh 3 mức: **Rực rỡ / Dịu nhẹ / Tĩnh**, lưu vào `localStorage` và đi kèm sao lưu JSON).
- **Hiệu ứng đa tầng đặc trưng cho từng chủ đề (tối ưu 60fps bằng Offscreen Sprite Cache + Delta-Time):**
  - **✨ Đêm Đom Đóm:** bầu trời sao lấp lánh, dải cực quang trôi mềm, đom đóm 2 tầng hào quang vàng – hổ phách – tím, sao băng ngẫu nhiên và vệt bụi sao theo chuột/chạm.
  - **☕ Quán Cà Phê Giấy:** 4 dải nắng chiều nghiêng đung đưa, làn khói trà/cà phê bay nhẹ, bokeh mật ong, bụi nắng vàng và lá thu xoay trôi ở tầng trước.
  - **🌧️ Cửa Sổ Mưa:** ánh đèn phố bokeh nhòe, mưa rơi 2 chiều sâu, tia sáng mây xa cực dịu, giọt nước trong suốt bám & trượt trên kính cửa sổ và gợn sóng nước lan tỏa khi chạm.
  - **🌸 Gió Hoa Anh Đào:** cánh hoa anh đào vẽ chuẩn dáng có khía chữ V lật 3D theo từng đợt gió xuân đa tầng, bokeh hồng phấn và cánh hoa tung nhẹ khi tương tác.
- **Chuyển cảnh & hoàn thiện bề mặt:** thêm đợt bùng nổ hạt đặc trưng khi đổi theme, thêm ánh sáng lướt mềm khi rê chuột vào các thẻ Trang chủ, làm nền thẻ 2 chủ đề sáng thoáng nhẹ hơn để ánh nắng và hoa anh đào hiện rõ phía sau; nâng Service Worker lên `v11`.
