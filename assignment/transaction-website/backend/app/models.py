from sqlalchemy import Column, Integer, String, Numeric, Text, TIMESTAMP, JSON, func, UniqueConstraint
from sqlalchemy.orm import declarative_base

Base = declarative_base()

class Transaction(Base):
    __tablename__ = "transactions"
    id = Column(Integer, primary_key=True, index=True)
    transaction_id = Column(String, nullable=False, unique=True, index=True)
    source_account = Column(String, nullable=False)
    destination_account = Column(String, nullable=False)
    amount = Column(Numeric(12,2), nullable=False)
    currency = Column(String(10), nullable=False)
    status = Column(String(20), nullable=False, default="PROCESSING")  # PROCESSING | PROCESSED | FAILED
    created_at = Column(TIMESTAMP(timezone=True), server_default=func.now(), nullable=False)
    processed_at = Column(TIMESTAMP(timezone=True), nullable=True)
    result = Column(JSON, nullable=True)
    attempts = Column(Integer, nullable=False, default=0)

    __table_args__ = (
        UniqueConstraint("transaction_id", name="uq_transaction_id"),
    )
