# Quick dev run (from backend/)

# 1. Build & start services (Postgres, Redis, FastAPI, Celery)
docker compose up --build

# 2. Create DB table (one-time) - run migration or use psql
# Example SQL:
CREATE TABLE transactions (
  id SERIAL PRIMARY KEY,
  transaction_id TEXT NOT NULL UNIQUE,
  source_account TEXT NOT NULL,
  destination_account TEXT NOT NULL,
  amount NUMERIC(12,2) NOT NULL,
  currency TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'PROCESSING',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  processed_at TIMESTAMP WITH TIME ZONE NULL,
  result JSONB NULL,
  attempts INT NOT NULL DEFAULT 0
);

# 3. Test:
curl -X POST http://localhost:8000/v1/webhooks/transactions \
  -H "Content-Type: application/json" \
  -d '{"transaction_id":"txn-test-1","source_account":"accA","destination_account":"accB","amount":123.45,"currency":"INR"}'

# returns 202 quickly; after ~30s query:
curl http://localhost:8000/v1/transactions/txn-test-1
