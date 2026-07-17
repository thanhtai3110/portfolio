"""
routers/skills.py
------------------
Endpoints:
    GET  /skills   -> danh sách kỹ năng
    POST /skills   -> thêm kỹ năng mới
"""

from typing import List

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

import crud
import schemas
from database import get_db

router = APIRouter(prefix="/api/skills", tags=["Skills"])


@router.get("", response_model=List[schemas.Skill])
def read_skills(db: Session = Depends(get_db)):
    return crud.get_skills(db)


@router.post("", response_model=schemas.Skill, status_code=status.HTTP_201_CREATED)
def create_skill(skill: schemas.SkillCreate, db: Session = Depends(get_db)):
    return crud.create_skill(db, skill)
