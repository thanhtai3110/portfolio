"""
main.py
-------
Điểm khởi chạy chính của backend FastAPI.

Chạy server:
    uvicorn main:app --reload

Swagger UI tự động có sẵn tại:
    http://127.0.0.1:8000/docs
"""

import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import Base, engine
from routers import projects, skills, certificates, experiences, contact
import os
import time
from sqlalchemy.exc import OperationalError

for attempt in range(10):
    try:
        Base.metadata.create_all(bind=engine)
        print("Ket noi database thanh cong.")
        break
    except OperationalError as e:
        print(f"Lan {attempt + 1}: chua ket noi duoc database, thu lai sau 3 giay... ({e})")
        time.sleep(3)
else:
    print("Khong the ket noi database sau nhieu lan thu.")
# Base.metadata.create_all(bind=engine)



app = FastAPI(
    title="Portfolio API",
    description="Backend API cho website Portfolio cá nhân của Python Backend Developer.",
    version="1.0.0",
)

# --- CORS ---------------------------------------------------------------
# Cho phép frontend (chạy ở origin khác, vd Live Server / file tĩnh) gọi API này.
raw_origins = os.getenv(
    "CORS_ORIGINS",
    "http://127.0.0.1:5500,http://localhost:5500,http://127.0.0.1:8000,http://localhost:8000",
)
origins = [o.strip() for o in raw_origins.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Routers --------------------------------------------------------------
app.include_router(projects.router)
app.include_router(skills.router)
app.include_router(certificates.router)
app.include_router(experiences.router)
app.include_router(contact.router)


@app.get("/", tags=["Root"])
def root():
    """Kiểm tra nhanh xem API có đang chạy hay không."""
    return {
        "message": "Portfolio API đang chạy.",
        "docs": "/docs",
        "endpoints": [
            "/api/projects",
            "/api/skills",
            "/api/certificates",
            "/api/experiences",
            "/api/contact",
        ],
    }


@app.get("/health", tags=["Root"])
def health_check():
    return {"status": "ok"}
