from app.celery_app import celery
from app.db_sync import SessionLocal
from app.models import Transaction
from sqlalchemy import select, update
import time
from datetime import datetime
import json

@celery.task(bind=True, max_retries=3, default_retry_delay=5)
def process_transaction(self, transaction_id: str):
    """
    Celery task that simulates external processing with 30s delay and marks transaction PROCESSED.
    """
    try:
        # Simulate external call
        time.sleep(30)

        session = SessionLocal()
        try:
            # fetch transaction
            stmt = select(Transaction).where(Transaction.transaction_id == transaction_id)
            tx = session.execute(stmt).scalar_one_or_none()
            if tx is None:
                # nothing to do
                return {"status": "MISSING"}

            # If already processed, exit
            if tx.status == "PROCESSED":
                return {"status": "ALREADY_PROCESSED"}

            # Simulate result data
            result = {
                "external_ref": f"ext_{transaction_id}",
                "processed_by": "celery_task",
                "processed_at": datetime.utcnow().isoformat() + "Z"
            }

            # update
            upd = update(Transaction).where(Transaction.transaction_id == transaction_id).values(
                status="PROCESSED",
                processed_at=datetime.utcnow(),
                result=result
            )
            session.execute(upd)
            session.commit()
            return {"status": "PROCESSED", "result": result}
        finally:
            session.close()
    except Exception as exc:
        raise self.retry(exc=exc)
