import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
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

export default function Clients() {
  const [clients, setClients] = useState([])
  const [testimonials, setTestimonials] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.getClients(),
      api.getTestimonials()
    ]).then(([clientsData, testimonialsData]) => {
      setClients(clientsData)
      setTestimonials(testimonialsData)
    }).catch(() => {})
      .finally(() => setLoading(false))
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
              <SectionLabel pulse>Our Clients</SectionLabel>
            </motion.div>
            <motion.h1 
              variants={fadeInUp}
              className="font-display text-[2.75rem] md:text-6xl leading-[1.05] tracking-[-0.02em] mt-8"
            >
              Trusted by <span className="gradient-text">Industry Leaders</span>
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-lg text-muted-foreground mt-8"
            >
              We are proud to serve a diverse portfolio of clients across various industries, helping them achieve financial excellence.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Clients Grid */}
      <section className="py-20 bg-muted">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
          >
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <h2 className="font-display text-2xl md:text-3xl">Companies We Have Worked With</h2>
            </motion.div>

            {loading ? (
              <div className="text-center text-muted-foreground">Loading...</div>
            ) : clients.length > 0 ? (
              <motion.div 
                variants={stagger}
                className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8"
              >
                {clients.map(client => (
                  <motion.div
                    key={client.id}
                    variants={fadeInUp}
                    className="bg-card rounded-xl p-6 flex items-center justify-center border border-border hover:border-accent/30 transition-colors"
                  >
                    {client.logo_url ? (
                      <img 
                        src={client.logo_url} 
                        alt={client.name} 
                        className="h-12 object-contain grayscale hover:grayscale-0 transition-all" 
                      />
                    ) : (
                      <span className="text-lg font-semibold text-foreground">{client.name}</span>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className="text-center text-muted-foreground">No clients to display</div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-28 md:py-44">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <SectionLabel>Testimonials</SectionLabel>
              <h2 className="font-display text-3xl md:text-[3.25rem] leading-[1.15] mt-6">
                What Our Clients <span className="gradient-text">Say</span>
              </h2>
            </motion.div>

            {loading ? (
              <div className="text-center text-muted-foreground">Loading testimonials...</div>
            ) : testimonials.length > 0 ? (
              <motion.div 
                variants={stagger}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {testimonials.map((testimonial, i) => (
                  <motion.div 
                    key={testimonial.id} 
                    variants={fadeInUp}
                    className={i === 1 ? 'lg:-translate-y-4' : ''}
                  >
                    <Card className={`h-full ${i === 1 ? 'border-accent/30' : ''}`}>
                      <div className="text-7xl text-accent/20 font-display leading-none mb-4">"</div>
                      <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                        {testimonial.content}
                      </p>
                      <div className="flex items-center gap-4 mt-auto">
                        <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center">
                          <span className="text-white font-semibold text-lg">
                            {testimonial.client_name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <div className="font-semibold text-lg">{testimonial.client_name}</div>
                          <div className="text-muted-foreground">{testimonial.company}</div>
                        </div>
                      </div>
                      {testimonial.rating && (
                        <div className="flex gap-1 mt-4">
                          {[...Array(5)].map((_, j) => (
                            <span 
                              key={j} 
                              className={j < testimonial.rating ? 'text-accent' : 'text-border'}
                            >
                              *
                            </span>
                          ))}
                        </div>
                      )}
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className="text-center text-muted-foreground">No testimonials to display</div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  )
}
