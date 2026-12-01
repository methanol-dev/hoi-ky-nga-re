# Nguồn Âm Thanh & Giấy Phép (`story-edition/assets/audio/`)

Tất cả tài nguyên âm thanh trong thư mục này đều thuộc giấy phép **CC0 1.0 Universal (Public Domain Dedication)** hoặc **Public Domain**, được tải trực tiếp từ **OpenGameArt.org** và **Wikimedia Commons**, và tối ưu chuẩn hóa âm lượng + vòng lặp mượt (seamless crossfade loop) về định dạng MP3 44.1kHz stereo để tương thích đa trình duyệt (Chrome, Firefox, Edge, Safari) với tổng dung lượng gọn nhẹ (~3.64 MB).

| File cục bộ | Vai trò | Tác phẩm gốc & Tác giả | Nguồn tải | Giấy phép |
| :--- | :--- | :--- | :--- | :--- |
| `bgm_theme.mp3` | Nhạc nền chính êm dịu (guitar mộc & ambient pad, vòng lặp ~110s) | *Sunset Plains* — **Yoiyami** | [OpenGameArt: Sunset Plains](https://opengameart.org/content/sunset-plains) (`sunset_plains.wav`) | CC0 1.0 |
| `bgm_melancholy.mp3` | Nhạc nền trầm lắng / căng thẳng (piano solo, vòng lặp ~105s) | *Gnossienne No. 1* — **Erik Satie**, trình diễn bởi **La Pianista** | [Wikimedia Commons: File:Satie - Gnossienne 1.ogg](https://commons.wikimedia.org/wiki/File:Satie_-_Gnossienne_1.ogg) | Public Domain |
| `amb_rain.mp3` | Âm thanh môi trường mưa rơi (vòng lặp 35s) | *Rain (loopable) — Loop 4* — **Ylmir** | [OpenGameArt: Rain (loopable)](https://opengameart.org/content/rain-loopable) (`Rain OGG.zip` / `4.ogg`) | CC0 1.0 |
| `amb_hearth.mp3` | Âm thanh môi trường bếp lửa cháy tí tách (vòng lặp 26.5s) | *Fireplace Sound loop* — **PagDev** | [OpenGameArt: Fireplace Sound loop](https://opengameart.org/content/fireplace-sound-loop) (`fire.wav`) | CC0 1.0 |
| `amb_night.mp3` | Âm thanh môi trường đêm quê tiếng dế (vòng lặp 20s) | *Crickets Ambient Noise (Loopable)* — **Wolfgang_** | [OpenGameArt: Crickets Ambient Noise (Loopable)](https://opengameart.org/content/crickets-ambient-noise-loopable) (`crickets_1.mp3`) | CC0 1.0 |
| `sfx_page.mp3` | Hiệu ứng lật trang nhật ký nhẹ (0.58s) | *10 Book Page Flips (book_flip.4)* — **StarNinjas** | [OpenGameArt: 10 Book Page Flips](https://opengameart.org/content/10-book-page-flips) (`book_flips_-_starninjas.zip`) | CC0 1.0 |
| `sfx_heartbeat.mp3` | Hiệu ứng nhịp tim trầm khi hồi hộp/bệnh viện (1.5s) | *Heartbeat Sounds (heartbeat_slow_0)* — **bart** | [OpenGameArt: Heartbeat Sounds](https://opengameart.org/content/heartbeat-sounds) (`heartbeat_slow_0.wav`) | CC0 1.0 |

## Ghi chú xử lý kỹ thuật
- Các file âm thanh gốc được kiểm tra header, cắt đoạn và nối vòng lặp tròn (`acrossfade` tam giác 1.8s–3s tại điểm nối) bằng `ffmpeg` để khi bật `<audio loop>` không bị khựng hay hụt âm thanh.
- Lọc tần số thấp (`highpass`) nhẹ cho tiếng lửa và dế đêm để loại ù nền, chuẩn hóa biên độ trung bình quanh `-21 dB` đến `-26 dB` RMS (không clipping) và được điều tiết âm lượng mượt qua `js/vn-audio.js`.
