const { pool } = require('../config/database');
const fs = require('fs');
const path = require('path');

async function migrate() {
  try {
    const migrationSQL = fs.readFileSync(
      path.join(__dirname, 'schema.sql'),
      'utf8'
    );

    await pool.query(migrationSQL);
    console.log('Migration completed successfully!');
    
    // Seed initial data
    await seedData();
    console.log('Initial data seeded successfully!');
    
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

async function seedData() {
  // Create some sample routes and buses
  const routes = [
    { origin: 'Mumbai', destination: 'Pune', distance: 150, duration: 3 },
    { origin: 'Mumbai', destination: 'Delhi', distance: 1400, duration: 24 },
    { origin: 'Delhi', destination: 'Jaipur', distance: 280, duration: 5 },
    { origin: 'Pune', destination: 'Bangalore', distance: 850, duration: 12 },
    { origin: 'Bangalore', destination: 'Chennai', distance: 350, duration: 6 },
  ];

  const buses = [
    { name: 'Volvo AC Sleeper', type: 'Sleeper', total_seats: 52 },
    { name: 'Mercedes AC Semi-Sleeper', type: 'Semi-Sleeper', total_seats: 52 },
    { name: 'Scania AC Sleeper', type: 'Sleeper', total_seats: 52 },
  ];

  // Insert routes
  for (const route of routes) {
    await pool.query(
      `INSERT INTO routes (origin, destination, distance_km, duration_hours)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (origin, destination) DO NOTHING`,
      [route.origin, route.destination, route.distance, route.duration]
    );
  }

  // Insert buses
  for (const bus of buses) {
    await pool.query(
      `INSERT INTO buses (name, type, total_seats)
       VALUES ($1, $2, $3)
       ON CONFLICT DO NOTHING`,
      [bus.name, bus.type, bus.total_seats]
    );
  }

  // Create some bus schedules
  const routeIds = await pool.query('SELECT id FROM routes');
  const busIds = await pool.query('SELECT id FROM buses');

  if (routeIds.rows.length > 0 && busIds.rows.length > 0) {
    const today = new Date();
    for (let i = 0; i < 3; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      
      for (const routeId of routeIds.rows.slice(0, 3)) {
        for (const busId of busIds.rows.slice(0, 2)) {
          const departureTime = new Date(date);
          departureTime.setHours(8 + (i * 4), 0, 0, 0);
          
          await pool.query(
            `INSERT INTO bus_schedules (bus_id, route_id, departure_time, base_fare)
             VALUES ($1, $2, $3, $4)
             ON CONFLICT DO NOTHING`,
            [busId.id, routeId.id, departureTime, 500 + Math.floor(Math.random() * 1000)]
          );
        }
      }
    }
  }
}

if (require.main === module) {
  migrate();
}

module.exports = { migrate, seedData };



