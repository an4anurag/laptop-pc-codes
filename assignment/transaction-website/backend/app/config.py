from pydantic import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str = "postgresql://dev:dev@postgres:5432/dev"
    REDIS_BROKER_URL: str = "redis://redis:6379/0"
    REDIS_BACKEND_URL: str = "redis://redis:6379/1"
    CELERY_TASK_MODULE: str = "app.tasks"
    # For Supabase (frontend), not required by backend but show example
    SUPABASE_URL: str = ""
    SUPABASE_ANON_KEY: str = ""

    class Config:
        env_file = ".env"

settings = Settings()
