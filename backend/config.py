"""
Application Configuration
AI Mock Interview Backend
"""

import os
from pathlib import Path
from dotenv import load_dotenv

# ==========================================================
# BASE DIRECTORY
# ==========================================================

BASE_DIR = Path(__file__).resolve().parent

# ==========================================================
# LOAD .env FILE
# ==========================================================

ENV_FILE = BASE_DIR / ".env"

if ENV_FILE.exists():
    load_dotenv(dotenv_path=ENV_FILE)
else:
    print(f"WARNING: .env file not found at {ENV_FILE}")

# ==========================================================
# CONFIGURATION CLASS
# ==========================================================

class Config:

    # -------------------------
    # Flask
    # -------------------------

    SECRET_KEY = os.getenv("SECRET_KEY", "secret123")

    # -------------------------
    # JWT
    # -------------------------

    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "jwt-secret-key")

    # -------------------------
    # MySQL
    # -------------------------

    DB_HOST = os.getenv("DB_HOST", "localhost")

    DB_PORT = int(os.getenv("DB_PORT", 3306))

    DB_USER = os.getenv("DB_USER", "root")

    DB_PASSWORD = os.getenv("DB_PASSWORD", "")

    DB_NAME = os.getenv("DB_NAME", "ai_mock_interview")

    # -------------------------
    # Gemini
    # -------------------------

    GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "").strip()

    # -------------------------
    # Debug
    # -------------------------

    DEBUG = os.getenv("DEBUG", "True").lower() == "true"

    # -------------------------
    # Upload Folder
    # -------------------------

    UPLOAD_FOLDER = BASE_DIR / "uploads"

    os.makedirs(UPLOAD_FOLDER, exist_ok=True)


# ==========================================================
# VERIFY CONFIGURATION
# ==========================================================

if __name__ == "__main__":

    print("=" * 60)
    print("Configuration Loaded")
    print("=" * 60)

    print("BASE_DIR        :", BASE_DIR)
    print("ENV FILE        :", ENV_FILE)
    print("SECRET_KEY      :", Config.SECRET_KEY)
    print("DB_HOST         :", Config.DB_HOST)
    print("DB_PORT         :", Config.DB_PORT)
    print("DB_NAME         :", Config.DB_NAME)

    if Config.GEMINI_API_KEY:
        print("GEMINI_API_KEY :", Config.GEMINI_API_KEY[:10] + "********")
    else:
        print("GEMINI_API_KEY : NOT FOUND")

    print("=" * 60)

