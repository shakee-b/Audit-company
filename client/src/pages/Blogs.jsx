import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Calendar } from 'lucide-react'
import { Card, SectionLabel } from '../components/ui'
import { api } from '../lib/api'

const easeOut = [0.16, 1, 0.3, 1]

const fadeInUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } }
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
}

// function to format date
function formatDate(dateString) {
  var date = new Date(dateString)
  var options = {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }
  return date.toLocaleDateString('en-US', options)
}

export default function Blogs() {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // fetch blogs from api
    api.getBlogs()
      .then(function(data) {
        console.log('blogs loaded')
        setBlogs(data)
      })
      .catch(function(err) {
        console.log('error loading blogs')
      })
      .finally(function() {
        setLoading(false)
      })
  }, [])

  return (
    <div>
      {/* Hero */}
      <section className="py-28 md:py-36 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent" />
        <div className="max-w-6xl mx-auto px-6 relative">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.div variants={fadeInUp}>
              <SectionLabel pulse>Our Blog</SectionLabel>
            </motion.div>
            <motion.h1 
              variants={fadeInUp}
              className="font-display text-[2.75rem] md:text-6xl leading-[1.05] tracking-[-0.02em] mt-8"
            >
              Insights & <span className="gradient-text">Industry News</span>
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-lg text-muted-foreground mt-8"
            >
              Stay informed with the latest trends, regulatory updates, and best practices in the audit and finance industry.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          {loading == true ? (
            <div className="text-center text-muted-foreground">Loading articles...</div>
          ) : blogs.length > 0 ? (
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={stagger}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {blogs.map(function(blog, i) {
                return (
                  <motion.div key={i} variants={fadeInUp}>
                    <Link to={'/blogs/' + blog.slug}>
                      <Card hover className="h-full group">
                        {blog.image_url && (
                          <div className="relative h-48 -mx-6 -mt-6 mb-6 overflow-hidden rounded-t-xl">
                            <img 
                              src={blog.image_url} 
                              alt={blog.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                          </div>
                        )}
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                          <Calendar size={14} />
                          <span>{formatDate(blog.created_at)}</span>
                        </div>
                        <h3 className="text-xl font-semibold mb-3 group-hover:text-accent transition-colors">
                          {blog.title}
                        </h3>
                        <p className="text-muted-foreground mb-4 line-clamp-3">
                          {blog.excerpt}
                        </p>
                        <span className="inline-flex items-center gap-2 text-accent font-medium">
                          Read More
                          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                        </span>
                      </Card>
                    </Link>
                  </motion.div>
                )
              })}
            </motion.div>
          ) : (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">No blog posts available yet.</p>
              <p className="text-muted-foreground mt-2">Check back soon for updates.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
