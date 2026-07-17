"""
routers/contact.py
-------------------
Endpoints:
    POST /contact  -> nhận dữ liệu từ form Contact và lưu vào bảng "contacts"
    GET  /contact   -> (dành cho admin) xem lại danh sách tin nhắn đã gửi
"""

from typing import List

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

import crud
import schemas
from database import get_db

router = APIRouter(prefix="/api/contact", tags=["Contact"])


@router.post("", response_model=schemas.Contact, status_code=status.HTTP_201_CREATED)
def send_message(contact: schemas.ContactCreate, db: Session = Depends(get_db)):
    """Lưu tin nhắn liên hệ từ form phía frontend vào MySQL."""
    return crud.create_contact(db, contact)


@router.get("", response_model=List[schemas.Contact])
def list_messages(db: Session = Depends(get_db)):
    """Trả về toàn bộ tin nhắn đã nhận (dùng để kiểm tra / quản trị)."""
    return crud.get_contacts(db)
