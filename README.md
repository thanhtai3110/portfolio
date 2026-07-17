# Portfolio — Nguyễn Thành Tài (Python Backend Developer)

Website portfolio cá nhân full-stack:

- **Frontend**: HTML5, CSS3, JavaScript ES6 thuần (không jQuery) — xem `frontend/README.md`
- **Backend**: Python, FastAPI, SQLAlchemy ORM, Pydantic — xem `backend/README.md`
- **Database**: MySQL

## Chạy nhanh (2 bước)

```bash
# 1) Backend
cd backend
python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env      # rồi điền thông tin MySQL của bạn
python seed_data.py       # tạo bảng + dữ liệu mẫu
uvicorn main:app --reload # http://127.0.0.1:8000/docs

# 2) Frontend (terminal khác)
cd frontend
python3 -m http.server 5500   # http://127.0.0.1:5500
```

Mở `http://127.0.0.1:5500` — trang sẽ tự động lấy dữ liệu Projects / Skills /
Experience / Certificates từ backend, và form Contact sẽ lưu thẳng vào MySQL.

Nếu bạn chỉ muốn xem giao diện mà chưa cấu hình MySQL, cứ mở thẳng
`frontend/index.html` — trang vẫn hiển thị đầy đủ nhờ dữ liệu fallback tĩnh.

## Thư mục dự án

```
portfolio/
├── backend/
│   ├── main.py, database.py, models.py, schemas.py, crud.py, seed_data.py
│   ├── routers/ (projects, skills, experiences, certificates, contact)
│   └── requirements.txt
├── frontend/
│   ├── index.html, style.css, script.js
│   └── assets/ (images, icons, cv)
└── README.md  (file này)
```

## Thiết kế giao diện

- **Bảng màu**: nền đen-xanh navy sâu (`#060812`), điểm nhấn xanh dương
  (`#3b82f6`) và tím (`#8b5cf6`), gradient chủ đạo chạy giữa hai màu này.
- **Font**: Poppins (tiêu đề / nội dung) kết hợp JetBrains Mono cho các chi
  tiết mang tính "code" (nhãn section dạng `# 01_about`, cửa sổ terminal, tag
  công nghệ) — nhấn mạnh bản sắc backend developer.
- **Điểm nhấn riêng (signature element)**: cửa sổ terminal giả lập trong Hero,
  tự "gõ" log của `uvicorn`, kết hợp nền canvas mô phỏng các node mạng đang kết
  nối với nhau — ẩn dụ cho luồng request/response của một REST API.
- Hỗ trợ Dark Mode / Light Mode, responsive đầy đủ Desktop → Mobile.
