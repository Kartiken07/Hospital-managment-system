import os
from pathlib import Path
from dotenv import load_dotenv

env_path = Path(__file__).parent.parent / ".env"
load_dotenv(env_path)

BASE_DIR = Path(__file__).parent.parent


class Settings:
    PROJECT_NAME: str = "MediCare HMS"
    VERSION: str = "1.0.0"
    API_PREFIX: str = "/api"

    DATABASE_URL: str = os.getenv("DATABASE_URL", f"sqlite:///{BASE_DIR}/hms.db")

    SECRET_KEY: str = os.getenv("SECRET_KEY", "your-secret-key-change-in-production")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

    CORS_ORIGINS: list = [
        "http://localhost:5173",
        "http://localhost:5180",
        "http://localhost:3000",
        "https://hospital-managment-system.vercel.app",
    ]


settings = Settings()
