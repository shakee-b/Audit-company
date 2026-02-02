const express = require('express')
const pool = require('../db')

const router = express.Router()

// Get about content
router.get('/about', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM about_content')
    
    // Convert to key-value object for easier use
    const content = {}
    rows.forEach(row => {
      content[row.section_key] = {
        title: row.title,
        content: row.content,
        image_url: row.image_url
      }
    })
    
    res.json(content)
  } catch (err) {
    console.log('Get about error:', err.message)
    res.status(500).json({ error: 'Server error' })
  }
})

module.exports = router
