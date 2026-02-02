import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, X } from 'lucide-react'
import { Button, Card, Input, Textarea } from '../../components/ui'
import { adminApi } from '../../lib/api'

const iconOptions = ['shield', 'trending', 'users', 'file', 'chart', 'scale', 'building', 'calculator']

export default function AdminServices() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    icon: 'file',
    display_order: 0,
    active: true
  })

  const fetchServices = () => {
    adminApi.getServices()
      .then(setServices)
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchServices()
  }, [])

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      icon: 'file',
      display_order: 0,
      active: true
    })
    setEditingId(null)
    setShowForm(false)
  }

  const handleEdit = (service) => {
    setFormData({
      title: service.title,
      description: service.description,
      icon: service.icon || 'file',
      display_order: service.display_order,
      active: service.active === 1
    })
    setEditingId(service.id)
    setShowForm(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingId) {
        await adminApi.updateService(editingId, formData)
      } else {
        await adminApi.createService(formData)
      }
      resetForm()
      fetchServices()
    } catch (err) {
      alert(err.message)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this service?')) return
    try {
      await adminApi.deleteService(id)
      fetchServices()
    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold">Services</h1>
        {!showForm && (
          <Button onClick={() => setShowForm(true)}>
            <Plus size={18} />
            Add Service
          </Button>
        )}
      </div>

      {showForm && (
        <Card className="p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">
              {editingId ? 'Edit Service' : 'New Service'}
            </h2>
            <button onClick={resetForm} className="text-muted-foreground hover:text-foreground">
              <X size={20} />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Title"
              value={formData.title}
              onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
              required
            />
            <Textarea
              label="Description"
              value={formData.description}
              onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
              rows={4}
              required
            />
            <div>
              <label className="block text-sm font-medium mb-2">Icon</label>
              <select
                value={formData.icon}
                onChange={e => setFormData(prev => ({ ...prev, icon: e.target.value }))}
                className="w-full h-12 px-4 rounded-lg border border-border bg-transparent focus:outline-none focus:ring-2 focus:ring-accent"
              >
                {iconOptions.map(icon => (
                  <option key={icon} value={icon}>{icon}</option>
                ))}
              </select>
            </div>
            <Input
              label="Display Order"
              type="number"
              value={formData.display_order}
              onChange={e => setFormData(prev => ({ ...prev, display_order: parseInt(e.target.value) || 0 }))}
            />
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.active}
                onChange={e => setFormData(prev => ({ ...prev, active: e.target.checked }))}
                className="w-4 h-4"
              />
              <span>Active</span>
            </label>
            <div className="flex gap-4 pt-4">
              <Button type="submit">
                {editingId ? 'Update' : 'Create'} Service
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
      ) : services.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">No services yet. Create your first service.</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {services.map(service => (
            <Card key={service.id} className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">{service.title}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${service.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                      {service.active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{service.description}</p>
                  <p className="text-xs text-muted-foreground mt-1">Icon: {service.icon} | Order: {service.display_order}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleEdit(service)}
                    className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
                  >
                    <Pencil size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(service.id)}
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
