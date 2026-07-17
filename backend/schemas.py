"""
schemas.py
----------
Định nghĩa các Pydantic schema dùng để validate dữ liệu vào/ra của API.

Quy ước đặt tên:
    - XxxBase   : các field dùng chung
    - XxxCreate : dữ liệu client gửi lên khi tạo mới
    - XxxUpdate : dữ liệu client gửi lên khi cập nhật (các field optional)
    - Xxx       : dữ liệu trả về cho client (bao gồm id, created_at, ...)
"""

from datetime import datetime
from typing import Optional, List

from pydantic import BaseModel, EmailStr, Field, ConfigDict


# ---------------------------------------------------------------------------
# Technology
# ---------------------------------------------------------------------------
class TechnologyBase(BaseModel):
    name: str = Field(..., max_length=100)


class Technology(TechnologyBase):
    model_config = ConfigDict(from_attributes=True)
    id: int


# ---------------------------------------------------------------------------
# Project
# ---------------------------------------------------------------------------
class ProjectBase(BaseModel):
    title: str = Field(..., min_length=2, max_length=150)
    description: str = Field(..., min_length=5)
    image_url: Optional[str] = None
    tech_stack: Optional[str] = Field(None, max_length=300)
    github_url: Optional[str] = None
    demo_url: Optional[str] = None
    is_featured: Optional[int] = 0


class ProjectCreate(ProjectBase):
    pass


class ProjectUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=2, max_length=150)
    description: Optional[str] = None
    image_url: Optional[str] = None
    tech_stack: Optional[str] = None
    github_url: Optional[str] = None
    demo_url: Optional[str] = None
    is_featured: Optional[int] = None


class Project(ProjectBase):
    model_config = ConfigDict(from_attributes=True)
    id: int
    created_at: datetime


# ---------------------------------------------------------------------------
# Skill
# ---------------------------------------------------------------------------
class SkillBase(BaseModel):
    name: str = Field(..., max_length=100)
    percent: int = Field(..., ge=0, le=100)
    category: Optional[str] = Field(None, max_length=50)


class SkillCreate(SkillBase):
    pass


class Skill(SkillBase):
    model_config = ConfigDict(from_attributes=True)
    id: int


# ---------------------------------------------------------------------------
# Experience
# ---------------------------------------------------------------------------
class ExperienceBase(BaseModel):
    year: str = Field(..., max_length=20)
    title: str = Field(..., max_length=150)
    description: Optional[str] = None
    organization: Optional[str] = Field(None, max_length=150)


class ExperienceCreate(ExperienceBase):
    pass


class Experience(ExperienceBase):
    model_config = ConfigDict(from_attributes=True)
    id: int


# ---------------------------------------------------------------------------
# Certificate
# ---------------------------------------------------------------------------
class CertificateBase(BaseModel):
    name: str = Field(..., max_length=150)
    issuer: Optional[str] = Field(None, max_length=150)
    issue_date: Optional[str] = Field(None, max_length=30)
    image_url: Optional[str] = None
    credential_url: Optional[str] = None


class CertificateCreate(CertificateBase):
    pass


class Certificate(CertificateBase):
    model_config = ConfigDict(from_attributes=True)
    id: int


# ---------------------------------------------------------------------------
# Contact
# ---------------------------------------------------------------------------
class ContactCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    phone: Optional[str] = Field(None, max_length=30)
    subject: Optional[str] = Field(None, max_length=200)
    message: str = Field(..., min_length=5)


class Contact(ContactCreate):
    model_config = ConfigDict(from_attributes=True)
    id: int
    created_at: datetime
