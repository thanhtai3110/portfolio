"""
models.py
---------
Khai báo các bảng (model) trong MySQL bằng SQLAlchemy ORM.

Các bảng:
    - projects      : danh sách dự án trong portfolio
    - skills        : kỹ năng kèm % thành thạo
    - experiences   : timeline kinh nghiệm / học tập
    - certificates  : chứng chỉ đã đạt được
    - contacts      : tin nhắn gửi từ form liên hệ
    - technologies  : (bonus) danh sách công nghệ dùng cho từng project (FK -> projects)
"""

from datetime import datetime

from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    DateTime,
    ForeignKey,
    UniqueConstraint,
    CheckConstraint,
)
from sqlalchemy.orm import relationship

from database import Base


class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    title = Column(String(150), nullable=False)
    description = Column(Text, nullable=False)
    image_url = Column(String(500), nullable=True)
    tech_stack = Column(String(300), nullable=True)  # vd: "FastAPI, MySQL, SQLAlchemy"
    github_url = Column(String(500), nullable=True)
    demo_url = Column(String(500), nullable=True)
    is_featured = Column(Integer, default=0)  # 0 = false, 1 = true (đơn giản hoá cho MySQL)
    created_at = Column(DateTime, default=datetime.utcnow)

    technologies = relationship(
        "Technology", back_populates="project", cascade="all, delete-orphan"
    )


class Technology(Base):
    """Bảng phụ (Foreign Key -> projects) minh hoạ quan hệ 1-n."""

    __tablename__ = "technologies"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(100), nullable=False)
    project_id = Column(Integer, ForeignKey("projects.id", ondelete="CASCADE"), nullable=False)

    project = relationship("Project", back_populates="technologies")


class Skill(Base):
    __tablename__ = "skills"
    __table_args__ = (
        UniqueConstraint("name", name="uq_skill_name"),
        CheckConstraint("percent >= 0 AND percent <= 100", name="ck_skill_percent_range"),
    )

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(100), nullable=False)
    percent = Column(Integer, nullable=False, default=0)
    category = Column(String(50), nullable=True)  # vd: "Backend", "Frontend", "Tool"


class Experience(Base):
    __tablename__ = "experiences"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    year = Column(String(20), nullable=False)
    title = Column(String(150), nullable=False)
    description = Column(Text, nullable=True)
    organization = Column(String(150), nullable=True)


class Certificate(Base):
    __tablename__ = "certificates"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(150), nullable=False)
    issuer = Column(String(150), nullable=True)
    issue_date = Column(String(30), nullable=True)
    image_url = Column(String(500), nullable=True)
    credential_url = Column(String(500), nullable=True)


class Contact(Base):
    __tablename__ = "contacts"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(100), nullable=False)
    email = Column(String(150), nullable=False)
    phone = Column(String(30), nullable=True)
    subject = Column(String(200), nullable=True)
    message = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
