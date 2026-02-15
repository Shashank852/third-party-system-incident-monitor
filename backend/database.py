import time
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from .config import settings

def get_engine():
    max_retries = 5
    retry_interval = 5
    for i in range(max_retries):
        try:
            engine = create_engine(settings.DATABASE_URL)
            engine.connect()
            return engine
        except Exception as e:
            if i < max_retries - 1:
                print(f"Database connection failed, retrying in {retry_interval}s... ({i+1}/{max_retries})")
                time.sleep(retry_interval)
            else:
                raise e

engine = get_engine()
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
