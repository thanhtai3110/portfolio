# Frontend — Portfolio (HTML / CSS / JS thuần)

Giao diện portfolio tĩnh, không cần build tool. Mở trực tiếp bằng Live Server
(khuyến nghị) hoặc bất kỳ static server nào.

## Chạy nhanh

**Cách 1 — VS Code Live Server**
1. Mở thư mục `frontend/` trong VS Code.
2. Cài extension "Live Server".
3. Chuột phải vào `index.html` → "Open with Live Server".

**Cách 2 — Python static server**
```bash
cd frontend
python3 -m http.server 5500
```
Rồi mở `http://127.0.0.1:5500`.

## Kết nối với Backend

`script.js` gọi API tại `http://127.0.0.1:8000/api` (biến `API_BASE` ở đầu file).
Nếu backend chưa chạy, trang vẫn hiển thị đầy đủ nhờ dữ liệu fallback tĩnh
được định nghĩa sẵn trong `script.js`.

Nếu bạn deploy backend ở domain khác, cập nhật `API_BASE` cho phù hợp, và
thêm origin của frontend vào biến `CORS_ORIGINS` trong file `.env` của backend.

## Cấu trúc

```
frontend/
├── index.html      # toàn bộ cấu trúc trang (1 trang, nhiều section)
├── style.css        # design tokens (CSS variables) + toàn bộ style
├── script.js         # tương tác, animation, gọi API
└── assets/
    ├── images/
    ├── icons/
    └── cv/CV-NguyenThanhTai.pdf   # thay bằng CV thật của bạn
```

## Thay nội dung

- **Thông tin cá nhân / ảnh đại diện**: sửa trực tiếp trong `index.html`
  (phần Hero và About). Ảnh đại diện đang dùng avatar minh hoạ từ DiceBear —
  thay bằng `<img src="assets/images/avatar.jpg">` khi có ảnh thật.
- **CV**: thay file tại `assets/cv/CV-NguyenThanhTai.pdf` bằng CV thật, giữ
  nguyên tên file (hoặc đổi đường dẫn trong `index.html`).
- **Dự án / kỹ năng / kinh nghiệm / chứng chỉ**: nếu backend đang chạy, dữ
  liệu này lấy trực tiếp từ MySQL qua API — chỉnh trong database (hoặc qua
  `seed_data.py`) thay vì sửa HTML.
