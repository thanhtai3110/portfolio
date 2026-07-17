"""
routers/experiences.py
-----------------------
Endpoints:
    GET  /experiences  -> timeline kinh nghiệm / học tập
    POST /experiences  -> thêm 1 mốc kinh nghiệm mới
"""

from typing import List

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

import crud
import schemas
from database import get_db

router = APIRouter(prefix="/api/experiences", tags=["Experiences"])


@router.get("", response_model=List[schemas.Experience])
def read_experiences(db: Session = Depends(get_db)):
    return crud.get_experiences(db)


@router.post("", response_model=schemas.Experience, status_code=status.HTTP_201_CREATED)
def create_experience(experience: schemas.ExperienceCreate, db: Session = Depends(get_db)):
    return crud.create_experience(db, experience)
