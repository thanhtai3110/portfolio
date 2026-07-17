"""
crud.py
-------
Các hàm thao tác trực tiếp với database (Create, Read, Update, Delete).
Router chỉ gọi các hàm này, không viết SQL/ORM query trực tiếp trong router,
giúp code dễ test và dễ bảo trì hơn.
"""

from typing import List, Optional

from sqlalchemy.orm import Session

import models
import schemas


# ---------------------------------------------------------------------------
# Projects
# ---------------------------------------------------------------------------
def get_projects(db: Session, skip: int = 0, limit: int = 100) -> List[models.Project]:
    return (
        db.query(models.Project)
        .order_by(models.Project.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )


def get_project(db: Session, project_id: int) -> Optional[models.Project]:
    return db.query(models.Project).filter(models.Project.id == project_id).first()


def create_project(db: Session, project: schemas.ProjectCreate) -> models.Project:
    db_project = models.Project(**project.model_dump())
    db.add(db_project)
    db.commit()
    db.refresh(db_project)
    return db_project


def update_project(
    db: Session, project_id: int, project: schemas.ProjectUpdate
) -> Optional[models.Project]:
    db_project = get_project(db, project_id)
    if not db_project:
        return None
    update_data = project.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_project, field, value)
    db.commit()
    db.refresh(db_project)
    return db_project


def delete_project(db: Session, project_id: int) -> bool:
    db_project = get_project(db, project_id)
    if not db_project:
        return False
    db.delete(db_project)
    db.commit()
    return True


# ---------------------------------------------------------------------------
# Skills
# ---------------------------------------------------------------------------
def get_skills(db: Session) -> List[models.Skill]:
    return db.query(models.Skill).all()


def create_skill(db: Session, skill: schemas.SkillCreate) -> models.Skill:
    db_skill = models.Skill(**skill.model_dump())
    db.add(db_skill)
    db.commit()
    db.refresh(db_skill)
    return db_skill


# ---------------------------------------------------------------------------
# Experiences
# ---------------------------------------------------------------------------
def get_experiences(db: Session) -> List[models.Experience]:
    return db.query(models.Experience).order_by(models.Experience.year.asc()).all()


def create_experience(db: Session, experience: schemas.ExperienceCreate) -> models.Experience:
    db_experience = models.Experience(**experience.model_dump())
    db.add(db_experience)
    db.commit()
    db.refresh(db_experience)
    return db_experience


# ---------------------------------------------------------------------------
# Certificates
# ---------------------------------------------------------------------------
def get_certificates(db: Session) -> List[models.Certificate]:
    return db.query(models.Certificate).all()


def create_certificate(db: Session, certificate: schemas.CertificateCreate) -> models.Certificate:
    db_certificate = models.Certificate(**certificate.model_dump())
    db.add(db_certificate)
    db.commit()
    db.refresh(db_certificate)
    return db_certificate


# ---------------------------------------------------------------------------
# Contacts
# ---------------------------------------------------------------------------
def create_contact(db: Session, contact: schemas.ContactCreate) -> models.Contact:
    db_contact = models.Contact(**contact.model_dump())
    db.add(db_contact)
    db.commit()
    db.refresh(db_contact)
    return db_contact


def get_contacts(db: Session) -> List[models.Contact]:
    return db.query(models.Contact).order_by(models.Contact.created_at.desc()).all()
