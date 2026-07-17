"""
database.py
------------
Cấu hình kết nối MySQL bằng SQLAlchemy.
Đọc thông tin kết nối từ file .env (xem .env.example để biết các biến cần thiết).
"""

import os
from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

# Nạp biến môi trường từ file .env (nếu có)
load_dotenv()

DB_USER = os.getenv("DB_USER", "root")
DB_PASSWORD = os.getenv("DB_PASSWORD", "")
DB_HOST = os.getenv("DB_HOST", "localhost")
DB_PORT = os.getenv("DB_PORT", "3306")
DB_NAME = os.getenv("DB_NAME", "portfolio_db")

# Chuỗi kết nối MySQL, dùng driver PyMySQL (thuần Python, không cần biên dịch)
SQLALCHEMY_DATABASE_URL = (
    f"mysql+pymysql://root:123456@localhost:3306/portfolio_db"
)

# pool_pre_ping=True giúp tự động kiểm tra và loại bỏ kết nối "chết" trong pool
engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    pool_pre_ping=True,
    pool_recycle=3600,
    echo=False,
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base class dùng để khai báo các model (bảng) trong models.py
Base = declarative_base()


def get_db():
    """
    Dependency dùng cho FastAPI (Depends(get_db)).
    Mở 1 session cho mỗi request và luôn đóng lại sau khi xử lý xong,
    kể cả khi có lỗi xảy ra.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
