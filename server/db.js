const mysql = require('mysql2/promise')

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'admin123',
  database: process.env.DB_NAME || 'audit_company',
  waitForConnections: true,
  connectionLimit: 10
})

// Test connection on startup
pool.getConnection()
  .then(conn => {
    console.log('Database connected successfully')
    conn.release()
  })
  .catch(err => {
    console.log('Database connection failed:', err.message)
  })

module.exports = pool
