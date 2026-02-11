from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import os
import os
# import models - Removed to avoid circular import. Models are imported locally where needed.

# 1. System Database (Always Local SQLite)
# This stores configuration, API Keys, and Database Connection Strings
# 1. System Database (Replaced with Local MySQL)
# This stores configuration, API Keys, and Database Connection Strings
# Password with special char '@' must be URL encoded: Svini@1995 -> Svini%401995
# Password with special char '@' must be URL encoded: Svini@1995 -> Svini%401995
SYSTEM_DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./neuronchat.db")

system_engine = create_engine(
    SYSTEM_DATABASE_URL, pool_pre_ping=True
)
SystemSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=system_engine)

Base = declarative_base()

# 2. Application Database (Configurable)
# We handle the connection logic dynamically.

def get_settings_db():
    db = SystemSessionLocal()
    try:
        yield db
    finally:
        db.close()

def get_data_db():
    # 1. Check System DB for custom database_url
    system_db = SystemSessionLocal()
    custom_url = None
    try:
        # Import inside function to avoid circular import issues if helpful
        from models import SystemSetting
        # Use raw SQL or lightweight check if desired, but ORM is fine if models is loaded
        setting = system_db.query(SystemSetting).filter(SystemSetting.key == "database_url").first()
        if setting and setting.value and setting.value.strip():
            custom_url = setting.value.strip()
    except Exception as e:
        print(f"Error reading system settings: {e}")
    finally:
        system_db.close()

    # 2. Create/Get Engine
    if custom_url:
        db = None
        try:
            connect_args = {}
            if custom_url.startswith("sqlite"):
                connect_args = {"check_same_thread": False}
            
            # Add pool_pre_ping=True to handle "SSL connection closed" errors
            # It pings the DB before checking out a connection
            engine = create_engine(custom_url, connect_args=connect_args, pool_pre_ping=True)
            
            SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
            db = SessionLocal()
        except Exception as e:
            print(f"Failed to connect to custom DB {custom_url}: {e}")
            db = None

        if db:
            try:
                yield db
            finally:
                db.close()
            return
    
    # Fallback to Local System DB if custom URL missing or failed
    db = SystemSessionLocal()
    try:
        yield db
    finally:
        db.close()

# For backward compatibility during refactor
engine = system_engine
SessionLocal = SystemSessionLocal
get_db = get_data_db 
