require('dotenv').config()
const express = require('express')
const cors = require('cors')

const authRoutes = require('./modules/auth')
const blogsRoutes = require('./modules/blogs')
const servicesRoutes = require('./modules/services')
const clientsRoutes = require('./modules/clients')
const contactRoutes = require('./modules/contact')
const aboutRoutes = require('./modules/about')

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

// Routes
app.use('/api/auth', authRoutes)
app.use('/api', blogsRoutes)
app.use('/api', servicesRoutes)
app.use('/api', clientsRoutes)
app.use('/api', contactRoutes)
app.use('/api', aboutRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
