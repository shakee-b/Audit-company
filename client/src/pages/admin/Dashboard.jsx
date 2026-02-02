import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FileText, Settings, ArrowRight } from 'lucide-react'
import { Card } from '../../components/ui'
import { adminApi } from '../../lib/api'

export default function AdminDashboard() {
  const [stats, setStats] = useState({ blogs: 0, services: 0 })

  useEffect(() => {
    Promise.all([
      adminApi.getBlogs(),
      adminApi.getServices()
    ]).then(([blogs, services]) => {
      setStats({
        blogs: blogs.length,
        services: services.length
      })
    }).catch(() => {})
  }, [])

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-8">Dashboard</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center">
              <FileText size={24} className="text-white" />
            </div>
            <span className="text-3xl font-semibold">{stats.blogs}</span>
          </div>
          <h3 className="font-semibold mb-1">Blog Posts</h3>
          <p className="text-muted-foreground text-sm mb-4">Manage your blog content</p>
          <Link to="/admin/blogs" className="text-accent text-sm font-medium inline-flex items-center gap-1 hover:gap-2 transition-all">
            Manage Blogs <ArrowRight size={14} />
          </Link>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center">
              <Settings size={24} className="text-white" />
            </div>
            <span className="text-3xl font-semibold">{stats.services}</span>
          </div>
          <h3 className="font-semibold mb-1">Services</h3>
          <p className="text-muted-foreground text-sm mb-4">Manage your services</p>
          <Link to="/admin/services" className="text-accent text-sm font-medium inline-flex items-center gap-1 hover:gap-2 transition-all">
            Manage Services <ArrowRight size={14} />
          </Link>
        </Card>
      </div>

      <div className="mt-12">
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <Link to="/admin/blogs">
            <Card hover className="px-6 py-4 inline-flex items-center gap-3">
              <FileText size={20} className="text-accent" />
              <span>Add New Blog Post</span>
            </Card>
          </Link>
          <Link to="/admin/services">
            <Card hover className="px-6 py-4 inline-flex items-center gap-3">
              <Settings size={20} className="text-accent" />
              <span>Add New Service</span>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  )
}
