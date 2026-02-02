const express = require('express')
const pool = require('../db')

const router = express.Router()

// Get active clients
router.get('/clients', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM clients WHERE active = 1 ORDER BY display_order ASC'
    )
    res.json(rows)
  } catch (err) {
    console.log('Get clients error:', err.message)
    res.status(500).json({ error: 'Server error' })
  }
})

// Get active testimonials
router.get('/testimonials', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM testimonials WHERE active = 1 ORDER BY created_at DESC'
    )
    res.json(rows)
  } catch (err) {
    console.log('Get testimonials error:', err.message)
    res.status(500).json({ error: 'Server error' })
  }
})

module.exports = router
