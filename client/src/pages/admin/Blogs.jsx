import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, X } from 'lucide-react'
import { Button, Card, Input, Textarea } from '../../components/ui'
import { adminApi } from '../../lib/api'

export default function AdminBlogs() {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    image_url: '',
    published: false
  })

  const fetchBlogs = () => {
    adminApi.getBlogs()
      .then(setBlogs)
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchBlogs()
  }, [])

  const resetForm = () => {
    setFormData({
      title: '',
      slug: '',
      excerpt: '',
      content: '',
      image_url: '',
      published: false
    })
    setEditingId(null)
    setShowForm(false)
  }

  const handleEdit = (blog) => {
    setFormData({
      title: blog.title,
      slug: blog.slug,
      excerpt: blog.excerpt || '',
      content: blog.content,
      image_url: blog.image_url || '',
      published: blog.published === 1
    })
    setEditingId(blog.id)
    setShowForm(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingId) {
        await adminApi.updateBlog(editingId, formData)
      } else {
        await adminApi.createBlog(formData)
      }
      resetForm()
      fetchBlogs()
    } catch (err) {
      alert(err.message)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this blog?')) return
    try {
      await adminApi.deleteBlog(id)
      fetchBlogs()
    } catch (err) {
      alert(err.message)
    }
  }

  const generateSlug = (title) => {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold">Blogs</h1>
        {!showForm && (
          <Button onClick={() => setShowForm(true)}>
            <Plus size={18} />
            Add Blog
          </Button>
        )}
      </div>

      {showForm && (
        <Card className="p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">
              {editingId ? 'Edit Blog' : 'New Blog'}
            </h2>
            <button onClick={resetForm} className="text-muted-foreground hover:text-foreground">
              <X size={20} />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Title"
              value={formData.title}
              onChange={e => {
                setFormData(prev => ({
                  ...prev,
                  title: e.target.value,
                  slug: !editingId ? generateSlug(e.target.value) : prev.slug
                }))
              }}
              required
            />
            <Input
              label="Slug"
              value={formData.slug}
              onChange={e => setFormData(prev => ({ ...prev, slug: e.target.value }))}
              required
            />
            <Input
              label="Excerpt"
              value={formData.excerpt}
              onChange={e => setFormData(prev => ({ ...prev, excerpt: e.target.value }))}
              placeholder="Brief description for blog listing"
            />
            <Textarea
              label="Content"
              value={formData.content}
              onChange={e => setFormData(prev => ({ ...prev, content: e.target.value }))}
              rows={10}
              required
            />
            <Input
              label="Image URL"
              value={formData.image_url}
              onChange={e => setFormData(prev => ({ ...prev, image_url: e.target.value }))}
              placeholder="https://..."
            />
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.published}
                onChange={e => setFormData(prev => ({ ...prev, published: e.target.checked }))}
                className="w-4 h-4"
              />
              <span>Published</span>
            </label>
            <div className="flex gap-4 pt-4">
              <Button type="submit">
                {editingId ? 'Update' : 'Create'} Blog
              </Button>
              <Button type="button" variant="secondary" onClick={resetForm}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      {loading ? (
        <p className="text-muted-foreground">Loading...</p>
      ) : blogs.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">No blogs yet. Create your first blog post.</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {blogs.map(blog => (
            <Card key={blog.id} className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold truncate">{blog.title}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${blog.published ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {blog.published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{blog.excerpt}</p>
                  <p className="text-xs text-muted-foreground mt-1">/{blog.slug}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleEdit(blog)}
                    className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
                  >
                    <Pencil size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(blog.id)}
                    className="p-2 text-muted-foreground hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
