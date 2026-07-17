"""
routers/certificates.py
------------------------
Endpoints:
    GET  /certificates  -> danh sách chứng chỉ
    POST /certificates  -> thêm chứng chỉ mới
"""

from typing import List

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

import crud
import schemas
from database import get_db

router = APIRouter(prefix="/api/certificates", tags=["Certificates"])


@router.get("", response_model=List[schemas.Certificate])
def read_certificates(db: Session = Depends(get_db)):
    return crud.get_certificates(db)


@router.post("", response_model=schemas.Certificate, status_code=status.HTTP_201_CREATED)
def create_certificate(certificate: schemas.CertificateCreate, db: Session = Depends(get_db)):
    return crud.create_certificate(db, certificate)
