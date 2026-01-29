# Loylty Bus - Intercity Bus Ticketing System

A full-stack web application for intercity bus ticketing with segment booking functionality and concurrent booking handling.

## Features

- 🎫 **Easy Bus Search**: Search buses by origin, destination, and date
- 📍 **Segment Booking**: Book seats for any segment of the journey (not just origin to destination)
- 🔄 **Concurrent Booking Handling**: First-come-first-served with proper transaction handling
- 🪑 **Interactive Seat Selection**: Visual seat map with real-time availability
- ✅ **Booking Confirmation**: Detailed booking confirmation with ticket details
- 🚌 **52 Seats per Bus**: Standard bus capacity

## Tech Stack

### Backend
- **Node.js** with Express.js
- **PostgreSQL** database
- **pg** for database connection
- **express-validator** for input validation

### Frontend
- **React.js** with React Router
- **Axios** for API calls
- **date-fns** for date formatting
- Modern CSS with responsive design

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd loylty-intercity-bus-ticketing
```

### 2. Install Dependencies

Install all dependencies (root, server, and client):

```bash
npm run install-all
```

Or install them separately:

```bash
# Root dependencies
npm install

# Server dependencies
cd server
npm install

# Client dependencies
cd ../client
npm install
```

### 3. Database Setup

1. **Create PostgreSQL Database**:

```sql
CREATE DATABASE bus_ticketing;
```

2. **Configure Environment Variables**:

Create a `.env` file in the `server` directory:

```bash
cd server
cp .env.example .env
```

Edit `server/.env` with your database credentials:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=bus_ticketing
DB_USER=postgres
DB_PASSWORD=your_password
NODE_ENV=development
```

3. **Run Database Migrations**:

```bash
cd server
npm run migrate
```

This will:
- Create all necessary tables
- Set up indexes
- Create the seat availability check function
- Seed initial data (routes, buses, schedules)

### 4. Start the Application

#### Option 1: Run Both Server and Client Together

From the root directory:

```bash
npm run dev
```

#### Option 2: Run Separately

**Terminal 1 - Start Backend Server:**
```bash
cd server
npm run dev
```

**Terminal 2 - Start Frontend Client:**
```bash
cd client
npm start
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## Project Structure

```
loylty-intercity-bus-ticketing/
├── server/
│   ├── config/
│   │   └── database.js          # PostgreSQL connection pool
│   ├── migrations/
│   │   ├── migrate.js           # Migration script
│   │   └── schema.sql            # Database schema
│   ├── routes/
│   │   ├── buses.js             # Bus routes
│   │   ├── routes.js            # Route search endpoints
│   │   └── bookings.js          # Booking endpoints
│   ├── index.js                 # Express server entry point
│   ├── package.json
│   └── .env.example
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Home.js          # Search page
│   │   │   ├── SearchResults.js # Bus listing
│   │   │   ├── SeatSelection.js # Seat selection
│   │   │   └── BookingConfirmation.js
│   │   ├── services/
│   │   │   └── api.js           # API service
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── package.json
└── README.md
```

## API Endpoints

### Buses
- `GET /api/buses` - Get all buses
- `GET /api/buses/:id` - Get bus by ID

### Routes
- `GET /api/routes` - Get all routes
- `GET /api/routes/search?origin=&destination=&date=` - Search buses
- `GET /api/routes/:id` - Get route by ID

### Bookings
- `GET /api/bookings` - Get all bookings
- `GET /api/bookings/:id` - Get booking by ID
- `GET /api/bookings/availability/:scheduleId?boardingPoint=&droppingPoint=` - Check seat availability
- `POST /api/bookings` - Create new booking

### Health Check
- `GET /api/health` - Server health check

## Key Features Implementation

### 1. Segment Booking

Users can book seats for any segment of the journey. The system checks for overlapping segments to prevent double booking:

- If a seat is booked from "Mumbai" to "Delhi"
- Another user cannot book the same seat for "Pune" to "Jaipur" if it overlaps
- The system uses PostgreSQL functions and transaction locks to ensure data integrity

### 2. Concurrent Booking Handling

The system handles concurrent bookings using:

- **Database Transactions**: Each booking is wrapped in a transaction
- **Row-Level Locking**: `FOR UPDATE` lock on schedule to prevent race conditions
- **Availability Check**: Double-check seat availability before booking
- **Error Handling**: Returns appropriate error messages if seat is unavailable

### 3. Seat Availability

- Real-time seat availability checking
- Visual seat map showing available/occupied seats
- Segment-based availability (considers boarding and dropping points)

## Database Schema

### Tables

- **routes**: Bus routes (origin, destination, distance, duration)
- **buses**: Bus information (name, type, total_seats)
- **bus_schedules**: Schedule information (bus, route, departure time, fare)
- **bookings**: Booking records (passenger info, seat, segment, status)

### Key Constraints

- Unique constraint on `(schedule_id, seat_number, boarding_point, dropping_point, booking_status)` to prevent duplicate bookings
- Foreign key constraints for data integrity
- Indexes for performance optimization

## Development

### Adding New Routes/Buses

You can add new routes and buses directly in the database or modify the seed data in `server/migrations/migrate.js`.

### Customizing Seat Layout

The seat layout is configured in `client/src/components/SeatSelection.js`. Modify the `seatsPerRow` variable to change the layout.

## Troubleshooting

### Database Connection Issues

1. Ensure PostgreSQL is running
2. Check database credentials in `.env`
3. Verify database exists: `psql -U postgres -l`

### Port Already in Use

- Change `PORT` in `server/.env` for backend
- Change port in `client/package.json` scripts for frontend

### Migration Errors

- Drop and recreate database if needed
- Check PostgreSQL logs for detailed errors

## Production Deployment

### Build Frontend

```bash
cd client
npm run build
```

### Environment Variables

Set production environment variables:
- Database connection details
- API URLs
- Security settings

### Database

Run migrations on production database:
```bash
NODE_ENV=production npm run migrate
```

## License

This project is open source and available for educational purposes.

## Support

For issues or questions, please check the code comments or create an issue in the repository.



