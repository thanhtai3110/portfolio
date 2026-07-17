"""
seed_data.py
------------
Script tiện ích để đổ dữ liệu mẫu vào MySQL (skills, experiences, certificates, projects)
để trang portfolio có nội dung ngay khi chạy lần đầu.

Chạy:
    python seed_data.py
"""

from database import Base, engine, SessionLocal
import models

Base.metadata.create_all(bind=engine)

db = SessionLocal()

try:
    if db.query(models.Skill).count() == 0:
        skills = [
            ("HTML", 95, "Frontend"),
            ("CSS", 90, "Frontend"),
            ("JavaScript", 88, "Frontend"),
            ("Python", 96, "Backend"),
            ("FastAPI", 95, "Backend"),
            ("SQLAlchemy", 94, "Backend"),
            ("MySQL", 92, "Database"),
            ("Git", 90, "Tool"),
            ("GitHub", 90, "Tool"),
            ("REST API", 95, "Backend"),
        ]
        for name, percent, category in skills:
            db.add(models.Skill(name=name, percent=percent, category=category))

    if db.query(models.Experience).count() == 0:
        experiences = [
            ("2025", "Sinh viên CNTT", "Bắt đầu học Công nghệ thông tin.", None),
            ("2026", "Học Python", "Học lập trình Python nền tảng và nâng cao.", None),
            ("2026", "Học FastAPI", "Xây dựng REST API với FastAPI và SQLAlchemy.", None),
            ("2026", "Backend Developer", "Phát triển các hệ thống backend thực tế.", None),
        ]
        for year, title, description, organization in experiences:
            db.add(
                models.Experience(
                    year=year, title=title, description=description, organization=organization
                )
            )

    if db.query(models.Certificate).count() == 0:
        certificates = ["Python", "MySQL", "FastAPI", "Git", "HTML CSS", "JavaScript"]
        for name in certificates:
            db.add(models.Certificate(name=name, issuer="Self-study / Online Course"))

    if db.query(models.Project).count() == 0:
        projects = [
            (
                "Student Management System",
                "Hệ thống quản lý sinh viên: quản lý hồ sơ, điểm số, lớp học.",
                "FastAPI, MySQL, SQLAlchemy",
            ),
            (
                "Supply Chain Management API",
                "API quản lý chuỗi cung ứng: kho hàng, đơn hàng, nhà cung cấp.",
                "FastAPI, MySQL, Pydantic",
            ),
            (
                "Online Learning API",
                "Backend cho nền tảng học trực tuyến: khoá học, bài giảng, học viên.",
                "FastAPI, MySQL, JWT",
            ),
            (
                "Hospital Management System",
                "Quản lý bệnh nhân, lịch khám và hồ sơ y tế điện tử.",
                "FastAPI, MySQL, SQLAlchemy",
            ),
            (
                "Cinema Booking System",
                "Đặt vé xem phim trực tuyến, quản lý suất chiếu và ghế ngồi.",
                "FastAPI, MySQL, REST API",
            ),
            (
                "Library Management",
                "Quản lý mượn - trả sách, thành viên và kho sách thư viện.",
                "FastAPI, MySQL, SQLAlchemy",
            ),
            (
                "Inventory Management",
                "Theo dõi tồn kho, nhập - xuất hàng hoá theo thời gian thực.",
                "FastAPI, MySQL, Docker",
            ),
            (
                "Portfolio Website",
                "Website portfolio cá nhân full-stack với FastAPI và MySQL.",
                "HTML, CSS, JS, FastAPI, MySQL",
            ),
        ]
        for title, description, tech in projects:
            db.add(
                models.Project(
                    title=title,
                    description=description,
                    tech_stack=tech,
                    github_url="https://github.com/",
                    demo_url="#",
                    is_featured=1,
                )
            )

    db.commit()
    print("Đã seed dữ liệu mẫu thành công.")
finally:
    db.close()
