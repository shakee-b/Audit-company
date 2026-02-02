const express = require('express')
const pool = require('../db')

const router = express.Router()

// submit contact form
router.post('/contact', async function(req, res) {
  try {
    var name = req.body.name
    var email = req.body.email
    var phone = req.body.phone
    var company = req.body.company
    var message = req.body.message

    // validate required fields
    if (name == '' || name == null || name == undefined) {
      return res.status(400).json({ error: 'Name is required' })
    }
    if (email == '' || email == null || email == undefined) {
      return res.status(400).json({ error: 'Email is required' })
    }
    if (message == '' || message == null || message == undefined) {
      return res.status(400).json({ error: 'Message is required' })
    }

    // set phone and company to null if empty
    if (phone == '' || phone == undefined) {
      phone = null
    }
    if (company == '' || company == undefined) {
      company = null
    }

    await pool.query(
      'INSERT INTO contact_inquiries (name, email, phone, company, message) VALUES (?, ?, ?, ?, ?)',
      [name, email, phone, company, message]
    )

    console.log('contact form submitted by: ' + name)
    res.json({ message: 'Thank you for your inquiry. We will get back to you soon.' })
  } catch (err) {
    console.log('contact error: ' + err.message)
    res.status(500).json({ error: 'Server error' })
  }
})

module.exports = router
