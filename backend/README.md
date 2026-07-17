# Backend — Portfolio API (FastAPI + SQLAlchemy + MySQL)

## 1. Cài đặt

```bash
cd backend
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

## 2. Cấu hình MySQL

1. Tạo database:
   ```sql
   CREATE DATABASE portfolio_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
2. Sao chép `.env.example` thành `.env` và điền thông tin kết nối MySQL:
   ```bash
   cp .env.example .env
   ```
   ```
   DB_USER=root
   DB_PASSWORD=your_password
   DB_HOST=localhost
   DB_PORT=3306
   DB_NAME=portfolio_db
   CORS_ORIGINS=http://127.0.0.1:5500,http://localhost:5500
   ```

## 3. Khởi tạo bảng + dữ liệu mẫu

Bảng sẽ tự động được tạo khi chạy server (`Base.metadata.create_all`).
Để có sẵn dữ liệu mẫu (skills, experiences, certificates, projects):

```bash
python seed_data.py
```

## 4. Chạy server

```bash
uvicorn main:app --reload
```

- API chạy tại: `http://127.0.0.1:8000`
- Swagger UI (tài liệu API tự động): `http://127.0.0.1:8000/docs`
- ReDoc: `http://127.0.0.1:8000/redoc`

## 5. Danh sách Endpoint

| Method | Endpoint                | Mô tả                          |
|--------|--------------------------|---------------------------------|
| GET    | `/api/projects`          | Danh sách project               |
| GET    | `/api/projects/{id}`     | Chi tiết 1 project              |
| POST   | `/api/projects`          | Tạo project mới                 |
| PUT    | `/api/projects/{id}`     | Cập nhật project                |
| DELETE | `/api/projects/{id}`     | Xoá project                     |
| GET    | `/api/skills`            | Danh sách kỹ năng               |
| POST   | `/api/skills`            | Thêm kỹ năng mới                |
| GET    | `/api/certificates`      | Danh sách chứng chỉ             |
| POST   | `/api/certificates`      | Thêm chứng chỉ mới              |
| GET    | `/api/experiences`       | Timeline kinh nghiệm            |
| POST   | `/api/experiences`       | Thêm mốc kinh nghiệm mới        |
| POST   | `/api/contact`           | Gửi tin nhắn liên hệ (lưu MySQL)|
| GET    | `/api/contact`           | Xem danh sách tin nhắn đã nhận  |

## 6. Cấu trúc thư mục

```
backend/
├── main.py           # khởi tạo FastAPI app, CORS, include routers
├── database.py        # kết nối MySQL bằng SQLAlchemy (engine, session)
├── models.py           # ORM models (bảng): projects, skills, experiences,
│                        # certificates, contacts, technologies
├── schemas.py            # Pydantic schemas validate request/response
├── crud.py                 # hàm thao tác database (Create/Read/Update/Delete)
├── seed_data.py              # script đổ dữ liệu mẫu
├── routers/
│   ├── projects.py
│   ├── skills.py
│   ├── experiences.py
│   ├── certificates.py
│   └── contact.py
└── requirements.txt
```

## 7. Ghi chú thiết kế database

- `projects` 1—n `technologies` (khoá ngoại `technologies.project_id`,
  `ON DELETE CASCADE`) minh hoạ quan hệ Foreign Key.
- `skills.name` có ràng buộc `UNIQUE`.
- `skills.percent` có `CHECK (percent BETWEEN 0 AND 100)`.
- Mọi bảng dùng `id` làm `PRIMARY KEY AUTO_INCREMENT`.
- Dữ liệu form Contact được validate bằng Pydantic (`EmailStr` cho email)
  trước khi lưu vào bảng `contacts`.
