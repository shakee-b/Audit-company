const express = require('express')
const pool = require('../db')
const authMiddleware = require('../middleware/auth')

const router = express.Router()

// get all active services
router.get('/services', async function(req, res) {
  try {
    var query = 'SELECT * FROM services WHERE active = 1 ORDER BY display_order ASC'
    const [rows] = await pool.query(query)
    console.log('loaded ' + rows.length + ' services')
    res.json(rows)
  } catch (err) {
    console.log('error: ' + err.message)
    res.status(500).json({ error: 'Server error' })
  }
})

// get all services for admin
router.get('/admin/services', authMiddleware, async function(req, res) {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM services ORDER BY display_order ASC'
    )
    res.json(rows)
  } catch (err) {
    console.log('error: ' + err.message)
    res.status(500).json({ error: 'Server error' })
  }
})

// create new service
router.post('/admin/services', authMiddleware, async function(req, res) {
  try {
    var title = req.body.title
    var description = req.body.description
    var icon = req.body.icon
    var display_order = req.body.display_order
    var active = req.body.active

    // set default display order if not provided
    if (display_order == null || display_order == undefined) {
      display_order = 0
    }

    // convert active to 1 or 0
    var activeValue = 0
    if (active == true) {
      activeValue = 1
    }

    const [result] = await pool.query(
      'INSERT INTO services (title, description, icon, display_order, active) VALUES (?, ?, ?, ?, ?)',
      [title, description, icon, display_order, activeValue]
    )

    console.log('service created with id: ' + result.insertId)
    res.json({ id: result.insertId, message: 'Service created' })
  } catch (err) {
    console.log('error: ' + err.message)
    res.status(500).json({ error: 'Server error' })
  }
})

// update service
router.put('/admin/services/:id', authMiddleware, async function(req, res) {
  try {
    var id = req.params.id
    var title = req.body.title
    var description = req.body.description
    var icon = req.body.icon
    var display_order = req.body.display_order
    var active = req.body.active

    // convert active to 1 or 0
    var activeValue = 0
    if (active == true) {
      activeValue = 1
    }

    await pool.query(
      'UPDATE services SET title = ?, description = ?, icon = ?, display_order = ?, active = ? WHERE id = ?',
      [title, description, icon, display_order, activeValue, id]
    )

    console.log('service updated: ' + id)
    res.json({ message: 'Service updated' })
  } catch (err) {
    console.log('error: ' + err.message)
    res.status(500).json({ error: 'Server error' })
  }
})

// delete service
router.delete('/admin/services/:id', authMiddleware, async function(req, res) {
  try {
    var id = req.params.id
    await pool.query('DELETE FROM services WHERE id = ?', [id])
    console.log('service deleted: ' + id)
    res.json({ message: 'Service deleted' })
  } catch (err) {
    console.log('error: ' + err.message)
    res.status(500).json({ error: 'Server error' })
  }
})

module.exports = router
