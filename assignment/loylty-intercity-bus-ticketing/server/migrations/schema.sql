-- Create extension for UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Routes table
CREATE TABLE IF NOT EXISTS routes (
    id SERIAL PRIMARY KEY,
    origin VARCHAR(100) NOT NULL,
    destination VARCHAR(100) NOT NULL,
    distance_km INTEGER NOT NULL,
    duration_hours DECIMAL(5,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(origin, destination)
);

-- Buses table
CREATE TABLE IF NOT EXISTS buses (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    type VARCHAR(50) NOT NULL,
    total_seats INTEGER NOT NULL DEFAULT 52,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Bus Schedules table
CREATE TABLE IF NOT EXISTS bus_schedules (
    id SERIAL PRIMARY KEY,
    bus_id INTEGER NOT NULL REFERENCES buses(id) ON DELETE CASCADE,
    route_id INTEGER NOT NULL REFERENCES routes(id) ON DELETE CASCADE,
    departure_time TIMESTAMP NOT NULL,
    base_fare DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(bus_id, route_id, departure_time)
);

-- Bookings table
CREATE TABLE IF NOT EXISTS bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    schedule_id INTEGER NOT NULL REFERENCES bus_schedules(id) ON DELETE CASCADE,
    passenger_name VARCHAR(100) NOT NULL,
    passenger_email VARCHAR(100) NOT NULL,
    passenger_phone VARCHAR(20) NOT NULL,
    seat_number INTEGER NOT NULL,
    boarding_point VARCHAR(100) NOT NULL,
    dropping_point VARCHAR(100) NOT NULL,
    fare_amount DECIMAL(10,2) NOT NULL,
    booking_status VARCHAR(20) DEFAULT 'confirmed',
    booking_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(schedule_id, seat_number, boarding_point, dropping_point, booking_status)
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_bookings_schedule ON bookings(schedule_id);
CREATE INDEX IF NOT EXISTS idx_bookings_seat ON bookings(schedule_id, seat_number);
CREATE INDEX IF NOT EXISTS idx_schedules_route ON bus_schedules(route_id);
CREATE INDEX IF NOT EXISTS idx_schedules_departure ON bus_schedules(departure_time);

-- Create a function to check seat availability for segment booking
CREATE OR REPLACE FUNCTION check_seat_availability(
    p_schedule_id INTEGER,
    p_seat_number INTEGER,
    p_boarding_point VARCHAR,
    p_dropping_point VARCHAR
) RETURNS BOOLEAN AS $$
DECLARE
    v_conflicting_booking RECORD;
BEGIN
    -- Check if there's any booking for this seat that overlaps with the requested segment
    SELECT * INTO v_conflicting_booking
    FROM bookings
    WHERE schedule_id = p_schedule_id
      AND seat_number = p_seat_number
      AND booking_status = 'confirmed'
      AND (
          -- Case 1: Existing booking starts before and ends after boarding point
          (boarding_point <= p_boarding_point AND dropping_point > p_boarding_point)
          OR
          -- Case 2: Existing booking starts before dropping point and ends after
          (boarding_point < p_dropping_point AND dropping_point >= p_dropping_point)
          OR
          -- Case 3: Existing booking is completely within the requested segment
          (boarding_point >= p_boarding_point AND dropping_point <= p_dropping_point)
          OR
          -- Case 4: Requested segment is completely within existing booking
          (boarding_point <= p_boarding_point AND dropping_point >= p_dropping_point)
      );
    
    -- If no conflicting booking found, seat is available
    RETURN v_conflicting_booking IS NULL;
END;
$$ LANGUAGE plpgsql;



