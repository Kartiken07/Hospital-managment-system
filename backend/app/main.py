from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

from .config import settings
from .database import engine, Base
from .routers import auth, patients, doctors, staff, appointments, prescriptions, billing, medical_records, emergency, ai, stats

# Create all tables
Base.metadata.create_all(bind=engine)

# Seed database on first startup (only if empty)
def seed_if_empty():
    from sqlalchemy.orm import Session
    from .models import Doctor
    with Session(engine) as session:
        if session.query(Doctor).count() == 0:
            import subprocess, sys
            subprocess.run([sys.executable, os.path.join(os.path.dirname(__file__), "..", "seed.py")])

seed_if_empty()

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix=settings.API_PREFIX)
app.include_router(patients.router, prefix=settings.API_PREFIX)
app.include_router(doctors.router, prefix=settings.API_PREFIX)
app.include_router(staff.router, prefix=settings.API_PREFIX)
app.include_router(appointments.router, prefix=settings.API_PREFIX)
app.include_router(prescriptions.router, prefix=settings.API_PREFIX)
app.include_router(billing.router, prefix=settings.API_PREFIX)
app.include_router(medical_records.router, prefix=settings.API_PREFIX)
app.include_router(emergency.router, prefix=settings.API_PREFIX)
app.include_router(ai.router, prefix=settings.API_PREFIX, tags=["AI Assistant"])
app.include_router(stats.router, prefix=settings.API_PREFIX, tags=["Dashboard Stats"])


@app.get("/")
def root():
    return {
        "message": "MediCare HMS API",
        "version": settings.VERSION,
        "docs": "/docs",
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}
