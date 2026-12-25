# Bỏ Phố Về Quê: Hồi Ký Ngã Rẽ

![Bỏ Phố Về Quê: Hồi Ký Ngã Rẽ — Visual Novel Việt Nam 18 Kết Thúc](assets/og-cover.jpg)

> **Chơi ngay trực tiếp trên trình duyệt (miễn phí, không cần cài đặt):**  
> 👉 **[https://bophoveque.methanol.io.vn/](https://bophoveque.methanol.io.vn/)**

**Bỏ Phố Về Quê: Hồi Ký Ngã Rẽ** là tựa **game cốt truyện Visual Novel Việt Nam** (Interactive Fiction / Narrative Game) thuần HTML5 & Vanilla JavaScript. Người chơi hóa thân thành **Phạm Quang Minh** (28 tuổi, cựu Product/Tech Lead rời Sài Gòn trở về Xóm Đồi sau biến cố công ty) và tự tay định đoạt số phận qua **5 chương**, **52 cảnh phân nhánh**, **171 lựa chọn**, **30 dấu ấn Hiệu ứng Cánh bướm** và **18 kết thúc khác biệt**.

---

## Điểm nổi bật

- **Cốt truyện phân nhánh sâu sắc (5 Chương · 52 Cảnh · 171 Lựa chọn):** Từ chuyến xe đêm 04:15 sáng tại ngã ba sương mù, tra cứu bản đồ địa chính trên huyện, sao mẻ trà cổ thụ ban đêm, tuần tra hàng rào chống phá hoại, đối chất ngân hàng chính sách, phiên điều trần thanh tra liên ngành cấp tỉnh đến đêm tuần đuốc cuối năm.
- **30 Cờ Hiệu ứng Cánh bướm:** Mọi lựa chọn xuyên suốt 5 chương (ký NDA hay tố giác, lưu hồ sơ đất đai, tự sao trà, livestream gọi vốn, giữ di vật 1998, trao quyền Hợp tác xã cho Thảo Vy...) tạo phản ứng dây chuyền và định tuyến tới **18 cái kết** thuộc 4 nhóm: **Tốt đẹp (5)**, **Ngọt đắng (4)**, **Bi kịch (4)** và **Bí mật (5)**.
- **3 Luồng Tiếng nói Nội tâm:** *Lý Trí Sản Phẩm*, *Hoài Nghi Đô Thị* và *Ký Ức Hiên Nhà* phản hồi linh hoạt theo trạng thái tâm lý — đời sống (`Bình An`, `Gia Đình`, `Xóm Làng`, `Bản Lĩnh`, `Tài Chính`).
- **Đồ họa & Âm thanh khí hậu động:** 7 nhân vật × 8 biểu cảm bằng SVG phân tầng ánh sáng (`js/vn-art.js`), 6 bối cảnh Xóm Đồi kết hợp hạt thời tiết `<canvas>` (sương mù, mưa bấc, lửa bếp, sương muối) và nhạc nền / âm thanh môi trường vòng lặp mượt (`js/vn-audio.js`).
- **Tiện ích đọc truyện đầy đủ:** 3 ô Lưu/Tải độc lập (`localStorage`), **Tua cảnh đã đọc**, **Nhật ký lời thoại**, **Bảng Dấu ấn Cánh bướm** và **Cây 18 Kết thúc** lưu vĩnh viễn qua các lượt chơi lại.

---

## Điều khiển & Phím tắt

| Thao tác | Phím tắt / Cách dùng |
| :--- | :--- |
| Tiếp tục lời thoại / sang cảnh | `Space` hoặc `Enter` (hoặc bấm **Tiếp tục ▸**) |
| Chọn nhanh ngã rẽ | Phím số `1` – `9` |
| Đóng hộp thoại (Nhật ký, Lưu, Cây kết cục) | `Escape` |
| Tua nhanh đoạn đã đọc ở lượt chơi sau | Nút **⏭️ Tua đã đọc** |
| Bật / tắt nhạc nền & âm lượng | Nút `🎵` và `🔊` trên thanh công cụ |

---

## Cấu trúc dự án

```text
hoi-ky-nga-re/
├── index.html             # Trang chính, SEO meta, Open Graph, JSON-LD VideoGame & <noscript>
├── manifest.webmanifest   # Web App Manifest (PWA / mobile)
├── favicon.svg            # Biểu tượng ngọn đèn Xóm Đồi & lá chè
├── robots.txt             # Chỉ dẫn thu thập dữ liệu cho công cụ tìm kiếm
├── sitemap.xml            # Sơ đồ trang chuẩn XML
├── _headers               # Cấu hình Cache-Control & Security Headers cho Cloudflare Pages
├── css/
│   └── story.css          # Giao diện Visual Novel responsive (Desktop & Mobile)
├── js/
│   ├── story-data.js      # Dữ liệu kịch bản chuẩn 5 chương, 52 cảnh, 171 lựa chọn, 30 cờ, 18 kết thúc
│   ├── vn-engine.js       # Máy trạng thái cốt truyện, lưu/tải & bộ định tuyến kết cục
│   ├── vn-art.js          # Hệ thống chân dung SVG (7×8 biểu cảm) & hiệu ứng thời tiết Canvas
│   ├── vn-audio.js        # Bộ điều khiển nhạc nền, âm thanh môi trường & hiệu ứng
│   └── vn-ui.js           # Điều phối giao diện, modal & phím tắt
└── assets/
    ├── og-cover.jpg       # Ảnh bìa chia sẻ mạng xã hội (1200×630)
    ├── bg_*.jpg           # 6 bối cảnh Xóm Đồi
    ├── scenes/            # 14 cảnh minh họa CG (Chương 1–2)
    ├── icon-192.png       # Biểu tượng PWA 192×192
    ├── icon-512.png       # Biểu tượng PWA 512×512
    ├── VISUAL_CREDITS.md  # Nguồn & giấy phép hình ảnh
    └── audio/             # Nhạc nền, âm thanh môi trường & AUDIO_CREDITS.md
```

---

## Bản quyền tài nguyên

- Hình ảnh nền & đồ họa: xem [`assets/VISUAL_CREDITS.md`](assets/VISUAL_CREDITS.md).
- Âm thanh & nhạc nền (CC0 / Public Domain): xem [`assets/audio/AUDIO_CREDITS.md`](assets/audio/AUDIO_CREDITS.md).
