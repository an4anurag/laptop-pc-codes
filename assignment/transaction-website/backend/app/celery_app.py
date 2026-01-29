from celery import Celery
from app.config import settings

celery = Celery(
    "worker",
    broker=settings.REDIS_BROKER_URL,
    backend=settings.REDIS_BACKEND_URL,
)
celery.conf.task_routes = {"app.tasks.*": {"queue": "transactions"}}
celery.conf.task_track_started = True
