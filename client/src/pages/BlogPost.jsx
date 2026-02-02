import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar } from 'lucide-react'
import { Button, SectionLabel } from '../components/ui'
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

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

export default function BlogPost() {
  const { slug } = useParams()
  const [blog, setBlog] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    api.getBlog(slug)
      .then(setBlog)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-muted-foreground">Loading article...</p>
      </div>
    )
  }

  if (error || !blog) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6">
        <h1 className="font-display text-3xl mb-4">Article Not Found</h1>
        <p className="text-muted-foreground mb-8">The article you are looking for does not exist.</p>
        <Link to="/blogs">
          <Button variant="secondary">
            <ArrowLeft size={18} />
            Back to Blog
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div>
      {/* Hero */}
      <section className="py-20 md:py-28 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent" />
        <div className="max-w-4xl mx-auto px-6 relative">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.div variants={fadeInUp}>
              <Link to="/blogs" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8">
                <ArrowLeft size={18} />
                Back to Blog
              </Link>
            </motion.div>
            
            <motion.div variants={fadeInUp}>
              <SectionLabel>Blog</SectionLabel>
            </motion.div>
            
            <motion.h1 
              variants={fadeInUp}
              className="font-display text-[2rem] md:text-5xl leading-[1.1] tracking-[-0.02em] mt-6"
            >
              {blog.title}
            </motion.h1>
            
            <motion.div 
              variants={fadeInUp}
              className="flex items-center gap-2 text-muted-foreground mt-6"
            >
              <Calendar size={16} />
              <span>{formatDate(blog.created_at)}</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Image */}
      {blog.image_url && (
        <section className="pb-12">
          <div className="max-w-4xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeOut }}
            >
              <img 
                src={blog.image_url} 
                alt={blog.title}
                className="w-full h-auto rounded-2xl shadow-xl"
              />
            </motion.div>
          </div>
        </section>
      )}

      {/* Content */}
      <section className="py-12 pb-28">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOut, delay: 0.2 }}
            className="prose prose-lg max-w-none"
          >
            <div 
              className="text-foreground leading-relaxed space-y-6"
              style={{ whiteSpace: 'pre-wrap' }}
            >
              {blog.content}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-muted">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display text-2xl md:text-3xl mb-4">Want to discuss this topic?</h2>
          <p className="text-muted-foreground mb-8">Our team of experts is ready to help.</p>
          <Link to="/contact">
            <Button>Contact Us</Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
