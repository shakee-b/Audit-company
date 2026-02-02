import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Shield, TrendingUp, Users, FileCheck } from 'lucide-react'
import { Button, Card, SectionLabel } from '../components/ui'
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

const iconMap = {
  'shield': Shield,
  'trending': TrendingUp,
  'users': Users,
  'file': FileCheck
}

export default function Home() {
  const [services, setServices] = useState([])
  const [testimonials, setTestimonials] = useState([])
  const [clients, setClients] = useState([])

  useEffect(() => {
    api.getServices().then(setServices).catch(() => {})
    api.getTestimonials().then(setTestimonials).catch(() => {})
    api.getClients().then(setClients).catch(() => {})
  }, [])

  return (
    <div>
      {/* Hero Section */}
      <section className="py-28 md:py-44 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent" />
        <div className="max-w-6xl mx-auto px-6 relative">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center"
          >
            <div>
              <motion.div variants={fadeInUp}>
                <SectionLabel pulse>Trusted Audit Services</SectionLabel>
              </motion.div>
              
              <motion.h1 
                variants={fadeInUp}
                className="font-display text-[2.75rem] md:text-6xl lg:text-[5.25rem] leading-[1.05] tracking-[-0.02em] mt-8"
              >
                Financial Clarity for Your{' '}
                <span className="relative inline-block">
                  <span className="gradient-text">Business</span>
                  <span className="absolute bottom-[-0.25rem] md:bottom-[-0.5rem] left-0 h-3 md:h-4 w-full rounded-sm bg-gradient-to-r from-accent/15 to-accent-secondary/10" />
                </span>
              </motion.h1>

              <motion.p 
                variants={fadeInUp}
                className="text-lg text-muted-foreground mt-8 leading-relaxed max-w-xl"
              >
                Audit Solutions delivers comprehensive audit and assurance services that help businesses maintain financial integrity and build stakeholder confidence.
              </motion.p>

              <motion.div 
                variants={fadeInUp}
                className="flex flex-col sm:flex-row gap-4 mt-10"
              >
                <Link to="/contact">
                  <Button size="lg" className="w-full sm:w-auto group">
                    Get Started
                    <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link to="/services">
                  <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                    Our Services
                  </Button>
                </Link>
              </motion.div>
            </div>

            <motion.div 
              variants={fadeInUp}
              className="hidden lg:block relative"
            >
              <div className="relative w-full aspect-square">
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-accent/20 animate-rotate-slow" />
                <div className="absolute inset-8 rounded-full bg-gradient-to-br from-accent/10 to-accent-secondary/5" />
                <div className="absolute top-1/4 left-1/4 w-32 h-32 gradient-bg rounded-2xl shadow-xl animate-float flex items-center justify-center">
                  <Shield size={48} className="text-white" />
                </div>
                <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-foreground rounded-xl shadow-xl animate-float-slow flex items-center justify-center" style={{ animationDelay: '1s' }}>
                  <TrendingUp size={32} className="text-white" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-foreground text-white relative">
        <div className="absolute inset-0 dot-pattern" />
        <div className="max-w-6xl mx-auto px-6 relative">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { value: '500+', label: 'Clients Served' },
              { value: '15+', label: 'Years Experience' },
              { value: '98%', label: 'Client Retention' },
              { value: '50+', label: 'Team Experts' }
            ].map((stat, i) => (
              <motion.div 
                key={i} 
                variants={fadeInUp}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-display gradient-text">{stat.value}</div>
                <div className="text-white/60 mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-28 md:py-44">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.div variants={fadeInUp}>
              <SectionLabel>Our Services</SectionLabel>
            </motion.div>
            <motion.h2 
              variants={fadeInUp}
              className="font-display text-3xl md:text-[3.25rem] leading-[1.15] mt-6"
            >
              Comprehensive <span className="gradient-text">Audit Solutions</span>
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.slice(0, 6).map((service, i) => {
              const Icon = iconMap[service.icon] || FileCheck
              return (
                <motion.div key={service.id} variants={fadeInUp}>
                  <Card hover className="h-full">
                    <div className="w-14 h-14 gradient-bg rounded-xl flex items-center justify-center mb-5">
                      <Icon size={28} className="text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/services">
              <Button variant="secondary" className="group">
                View All Services
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Clients Logos */}
      {clients.length > 0 && (
        <section className="py-20 bg-muted">
          <div className="max-w-6xl mx-auto px-6">
            <p className="text-center text-muted-foreground mb-10">Trusted by leading organizations</p>
            <div className="flex flex-wrap justify-center items-center gap-12">
              {clients.map(client => (
                <div key={client.id} className="opacity-60 hover:opacity-100 transition-opacity">
                  {client.logo_url ? (
                    <img src={client.logo_url} alt={client.name} className="h-10 object-contain" />
                  ) : (
                    <span className="text-lg font-semibold text-foreground">{client.name}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-28 md:py-44">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
              className="text-center mb-16"
            >
              <motion.div variants={fadeInUp}>
                <SectionLabel>Testimonials</SectionLabel>
              </motion.div>
              <motion.h2 
                variants={fadeInUp}
                className="font-display text-3xl md:text-[3.25rem] leading-[1.15] mt-6"
              >
                What Our <span className="gradient-text">Clients Say</span>
              </motion.h2>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
              className="grid md:grid-cols-3 gap-6"
            >
              {testimonials.slice(0, 3).map((testimonial, i) => (
                <motion.div 
                  key={testimonial.id} 
                  variants={fadeInUp}
                  className={i === 1 ? 'md:-translate-y-4' : ''}
                >
                  <Card className={i === 1 ? 'border-accent/30' : ''}>
                    <div className="text-6xl text-accent/20 font-display leading-none mb-4">"</div>
                    <p className="text-muted-foreground mb-6">{testimonial.content}</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                        <span className="text-accent font-semibold">
                          {testimonial.client_name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <div className="font-semibold">{testimonial.client_name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.company}</div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-28 md:py-44 bg-foreground text-white relative">
        <div className="absolute inset-0 dot-pattern" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[150px]" />
        <div className="max-w-3xl mx-auto px-6 text-center relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
          >
            <motion.h2 
              variants={fadeInUp}
              className="font-display text-3xl md:text-[3.25rem] leading-[1.15]"
            >
              Ready to Elevate Your Financial Integrity?
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-white/60 text-lg mt-6"
            >
              Get in touch with our team of experts to discuss how we can help your business thrive.
            </motion.p>
            <motion.div variants={fadeInUp} className="mt-10">
              <Link to="/contact">
                <Button size="lg" className="group">
                  Contact Us Today
                  <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
