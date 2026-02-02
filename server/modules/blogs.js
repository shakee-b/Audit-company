const express = require('express')
const pool = require('../db')
const authMiddleware = require('../middleware/auth')

const router = express.Router()

// get all published blogs
router.get('/blogs', async function(req, res) {
  try {
    var query = 'SELECT id, title, slug, excerpt, image_url, created_at FROM blogs WHERE published = 1 ORDER BY created_at DESC'
    const [rows] = await pool.query(query)
    console.log('fetched ' + rows.length + ' blogs')
    res.json(rows)
  } catch (err) {
    console.log('error: ' + err.message)
    res.status(500).json({ error: 'Server error' })
  }
})

// get single blog by slug
router.get('/blogs/:slug', async function(req, res) {
  try {
    var slug = req.params.slug
    const [rows] = await pool.query(
      'SELECT * FROM blogs WHERE slug = ? AND published = 1',
      [slug]
    )

    if (rows.length == 0) {
      return res.status(404).json({ error: 'Blog not found' })
    }

    var blog = rows[0]
    res.json(blog)
  } catch (err) {
    console.log('error: ' + err.message)
    res.status(500).json({ error: 'Server error' })
  }
})

// get all blogs for admin
router.get('/admin/blogs', authMiddleware, async function(req, res) {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM blogs ORDER BY created_at DESC'
    )
    res.json(rows)
  } catch (err) {
    console.log('error: ' + err.message)
    res.status(500).json({ error: 'Server error' })
  }
})

// create new blog
router.post('/admin/blogs', authMiddleware, async function(req, res) {
  try {
    var title = req.body.title
    var slug = req.body.slug
    var content = req.body.content
    var excerpt = req.body.excerpt
    var image_url = req.body.image_url
    var published = req.body.published

    var publishedValue = 0
    if (published == true) {
      publishedValue = 1
    }

    const [result] = await pool.query(
      'INSERT INTO blogs (title, slug, content, excerpt, image_url, published) VALUES (?, ?, ?, ?, ?, ?)',
      [title, slug, content, excerpt, image_url, publishedValue]
    )

    console.log('blog created with id: ' + result.insertId)
    res.json({ id: result.insertId, message: 'Blog created' })
  } catch (err) {
    console.log('error: ' + err.message)
    res.status(500).json({ error: 'Server error' })
  }
})

// update blog
router.put('/admin/blogs/:id', authMiddleware, async function(req, res) {
  try {
    var id = req.params.id
    var title = req.body.title
    var slug = req.body.slug
    var content = req.body.content
    var excerpt = req.body.excerpt
    var image_url = req.body.image_url
    var published = req.body.published

    var publishedValue = 0
    if (published == true) {
      publishedValue = 1
    }

    await pool.query(
      'UPDATE blogs SET title = ?, slug = ?, content = ?, excerpt = ?, image_url = ?, published = ?, updated_at = NOW() WHERE id = ?',
      [title, slug, content, excerpt, image_url, publishedValue, id]
    )

    console.log('blog updated: ' + id)
    res.json({ message: 'Blog updated' })
  } catch (err) {
    console.log('error: ' + err.message)
    res.status(500).json({ error: 'Server error' })
  }
})

// delete blog
router.delete('/admin/blogs/:id', authMiddleware, async function(req, res) {
  try {
    var id = req.params.id
    await pool.query('DELETE FROM blogs WHERE id = ?', [id])
    console.log('blog deleted: ' + id)
    res.json({ message: 'Blog deleted' })
  } catch (err) {
    console.log('error: ' + err.message)
    res.status(500).json({ error: 'Server error' })
  }
})

module.exports = router
