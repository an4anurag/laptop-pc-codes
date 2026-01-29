# Quick Setup Guide

## Step-by-Step Setup Instructions

### 1. Install PostgreSQL
- Download and install PostgreSQL from https://www.postgresql.org/download/
- Remember your postgres user password during installation

### 2. Create Database
Open PostgreSQL command line (psql) or pgAdmin and run:
```sql
CREATE DATABASE bus_ticketing; //bus_ticketing_db
```

### 3. Install Node.js Dependencies

From the project root:
```bash
npm run install-all
```

Or manually:
```bash
npm install
cd server && npm install
cd ../client && npm install
```

### 4. Configure Environment

Copy the example environment file:
```bash
cd server
copy .env.example .env
```

Edit `server/.env` and update:
- `DB_PASSWORD` - Your PostgreSQL password
- Other database settings if needed

### 5. Run Database Migration

```bash
cd server
npm run migrate
```

This will:
- Create all database tables
- Set up indexes and functions
- Seed initial data (routes, buses, schedules)

### 6. Start the Application

**Option A: Run both together (recommended)**
```bash
# From project root
npm run dev
```

**Option B: Run separately**

Terminal 1 (Backend):
```bash
cd server
npm run dev
```

Terminal 2 (Frontend):
```bash
cd client
npm start
```

### 7. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Health Check: http://localhost:5000/api/health

## Testing the Application

1. **Search Buses**: Go to homepage, enter origin (e.g., "Mumbai"), destination (e.g., "Pune"), and select a date
2. **Select Bus**: Choose a bus from the results
3. **Enter Segment**: Enter boarding and dropping points (can be different from origin/destination)
4. **Select Seat**: Click on an available seat
5. **Enter Details**: Fill in passenger information
6. **Confirm Booking**: Complete the booking

## Testing Concurrent Bookings

To test concurrent booking handling:

1. Open two browser windows/tabs
2. Both search for the same bus and date
3. Both try to book the same seat for the same segment
4. The first one should succeed, the second should get an error message

## Troubleshooting

### Database Connection Error
- Check PostgreSQL is running
- Verify credentials in `server/.env`
- Ensure database `bus_ticketing` exists

### Port Already in Use
- Change `PORT` in `server/.env` for backend
- Or kill the process using the port

### Migration Fails
- Drop and recreate database: `DROP DATABASE bus_ticketing; CREATE DATABASE bus_ticketing;`
- Run migration again

### Module Not Found
- Run `npm install` in the respective directory (server or client)

## Sample Data

The migration script creates:
- 5 routes (Mumbai-Pune, Mumbai-Delhi, Delhi-Jaipur, Pune-Bangalore, Bangalore-Chennai)
- 3 buses (Volvo AC Sleeper, Mercedes AC Semi-Sleeper, Scania AC Sleeper)
- Multiple schedules for the next 3 days

You can modify `server/migrations/migrate.js` to add more sample data.



