const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const pool = require('../db')
const authMiddleware = require('../middleware/auth')

const router = express.Router()

// admin login
router.post('/login', async function(req, res) {
  try {
    var username = req.body.username
    var password = req.body.password

    // get admin from database
    const [rows] = await pool.query(
      'SELECT * FROM admins WHERE username = ?',
      [username]
    )

    // check if admin exists
    if (rows.length == 0) {
      console.log('login failed: user not found')
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    var admin = rows[0]
    
    // check password
    var validPassword = await bcrypt.compare(password, admin.password_hash)

    if (validPassword == false) {
      console.log('login failed: wrong password')
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    // create token
    var tokenData = {
      id: admin.id,
      username: admin.username
    }
    var token = jwt.sign(tokenData, process.env.JWT_SECRET, { expiresIn: '24h' })

    console.log('login successful for: ' + username)
    res.json({ token: token, username: admin.username })
  } catch (err) {
    console.log('login error: ' + err.message)
    res.status(500).json({ error: 'Server error' })
  }
})

// verify token
router.get('/verify', authMiddleware, function(req, res) {
  res.json({ valid: true, admin: req.admin })
})

module.exports = router
