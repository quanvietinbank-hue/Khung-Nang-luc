# VietinBank BEI Studio — Nền tảng Phỏng vấn Hành vi & Đánh giá Năng lực Lãnh đạo

Ứng dụng web hỗ trợ công tác **Phỏng vấn Sự kiện Hành vi (BEI – STAR-L)** theo **Khung Năng lực Cốt lõi & Lãnh đạo VietinBank**, tối ưu hóa cho phiên phỏng vấn chuẩn **60 phút** đi trọn vẹn qua **5 Năng lực Lãnh đạo** với **03 cấp vị trí đầu vào**: *Nhân viên (Tiềm năng)*, *Quản lý (Cấp III)* và *Lãnh đạo cấp trung (Cấp II)*.

---

## Tính năng nổi bật

- **Thiết lập Input 03 vị trí đầu vào:** Nhân viên / Chuyên viên *(Tiềm năng lãnh đạo / Next Gen)*, Quản lý *(Cấp III – Phòng/nhóm)* và Lãnh đạo cấp trung *(Cấp II – Đơn vị & Ngân hàng)*.
- **Output 1 — Kịch bản Phỏng vấn 60 Phút (Time-boxing 5 – 50 – 5):** Phủ trọn 5 Năng lực Lãnh đạo (*Tầm nhìn chiến lược, Phát triển đội ngũ, Đổi mới sáng tạo, Cân bằng rủi ro và phát triển, Chuyển đổi số*), mỗi năng lực gồm 01 câu hỏi Mở màn BEI và 04 câu hỏi đuổi chuyên gia (*Funneling, "Tôi hóa", Kiểm chứng số liệu R, Phản chứng / Cờ đỏ*).
- **Phòng Phỏng vấn Trực tiếp 3 Cột & AI Co-pilot:** Đồng hồ đếm 10 phút/năng lực (cảnh báo Vàng phút 8, Đỏ phút 10), ghi chép STAR-L tự động lưu, và trợ lý phân tích thời gian thực phát hiện hiệu ứng *"chúng tôi"*, ngôn ngữ lý thuyết, thiếu số liệu định lượng và dấu hiệu Cờ đỏ Văn hóa.
- **Output 2 — Chấm điểm Hành vi Độc lập (Blind BARS 1–5):** Thang neo hành vi 1–5 chuẩn VietinBank tương ứng cấp vị trí, bắt buộc gắn bằng chứng STAR-L và cảnh báo Cờ đỏ tự động.
- **Phòng Hiệu chỉnh Hội đồng (Calibration) & Báo cáo Tổng hợp:** Tự động tô đỏ chênh lệch `≥ 1.0` điểm giữa giám khảo, vẽ **Biểu đồ Radar SVG**, **Ma trận 9 ô (KPI × Năng lực)**, kết luận khuyến nghị tự động (*Ready Now / Ready Soon / Cờ đỏ*), **Kế hoạch Phát triển Cá nhân IDP 70–20–10** và xuất in PDF chuẩn thương hiệu VietinBank.
- **Cổng Ứng viên & Tự luyện STAR-L:** Hướng dẫn 4 bí quyết trả lời STAR-L kèm trình mô phỏng tự luyện nhận phản hồi tức thì.

---

## Cấu trúc dự án

```text
├── index.html                                           # Chuyển hướng nhanh cho GitHub Pages
├── web/
│   ├── index.html                                       # Trang chính ứng dụng VietinBank BEI Studio
│   ├── styles/
│   │   ├── design-system.css                            # VietinBank Design Tokens (#005993, #D71249, #80CEFF)
│   │   └── components.css                               # Giao diện 9 màn hình & CSS in báo cáo PDF
│   └── js/
│       ├── data.js                                      # 10 Năng lực, 40 Hành vi, Bộ câu hỏi 60' & BARS 1–5
│       ├── charts.js                                    # Biểu đồ Radar SVG, Ma trận 9 ô & AI Co-pilot
│       └── app.js                                       # Logic SPA 9 màn hình & lưu trạng thái localStorage
├── .agents/skills/vietinbank-behavioral-interview/      # Workspace Skill Phỏng vấn Hành vi BEI – STAR-L
├── quy trình.md                                         # Quy trình 7 giai đoạn xây dựng website chuẩn VietinBank
└── content.md                                           # Hệ thống UX Copywriting & nội dung chi tiết toàn trang
```

---

## Cách chạy nhanh

1. **Mở trực tiếp trên trình duyệt:** Mở tệp `web/index.html` bằng Chrome hoặc Edge (không cần cài đặt server).
2. **Hoặc bật GitHub Pages:** Vào `Settings → Pages → Build and deployment → Deploy from a branch (main / root)` để chạy trực tiếp online.
