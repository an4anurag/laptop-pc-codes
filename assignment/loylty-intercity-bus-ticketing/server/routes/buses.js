const express = require('express');
const router = express.Router();
const { pool } = require('../config/database');

// Get all buses
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM buses ORDER BY name');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching buses:', error);
    res.status(500).json({ error: 'Failed to fetch buses' });
  }
});

// Get bus by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM buses WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Bus not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching bus:', error);
    res.status(500).json({ error: 'Failed to fetch bus' });
  }
});

module.exports = router;



