from sqlalchemy import insert, select, update
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession
from app.models import Transaction
from datetime import datetime
from typing import Optional

async def insert_transaction_if_not_exists(db: AsyncSession, payload) -> bool:
    """
    Try to insert a transaction row; return True if inserted, False if existed.
    Uses SQL INSERT ... ON CONFLICT DO NOTHING via SQLAlchemy core text to be simple.
    """
    stmt = insert(Transaction).values(
        transaction_id=payload.transaction_id,
        source_account=payload.source_account,
        destination_account=payload.destination_account,
        amount=payload.amount,
        currency=payload.currency,
        status="PROCESSING"
    ).prefix_with("/* insert_transaction_if_not_exists */").on_conflict_do_nothing(
        index_elements=["transaction_id"]
    )
    result = await db.execute(stmt)
    await db.commit()
    # SQLAlchemy Core's result.rowcount may be None with some DBs; check existence as fallback:
    if result.rowcount and result.rowcount > 0:
        return True
    # Fallback: check if exists
    q = select(Transaction).where(Transaction.transaction_id == payload.transaction_id)
    r = await db.execute(q)
    tx = r.scalar_one_or_none()
    return tx is None  # if None then insertion did not happen; but conservative -> False

async def get_transaction(db: AsyncSession, transaction_id: str):
    q = select(Transaction).where(Transaction.transaction_id == transaction_id)
    r = await db.execute(q)
    return r.scalar_one_or_none()

async def mark_processed(db: AsyncSession, transaction_id: str, result: Optional[dict] = None):
    stmt = update(Transaction).where(Transaction.transaction_id == transaction_id).values(
        status="PROCESSED",
        processed_at=datetime.utcnow(),
        result=result
    )
    await db.execute(stmt)
    await db.commit()
