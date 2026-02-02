import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Shield, TrendingUp, Users, FileCheck, BarChart3, Scale, Building2, Calculator } from 'lucide-react'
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
  'file': FileCheck,
  'chart': BarChart3,
  'scale': Scale,
  'building': Building2,
  'calculator': Calculator
}

export default function Services() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.getServices()
      .then(setServices)
      .catch(() => {})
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
              <SectionLabel pulse>Our Services</SectionLabel>
            </motion.div>
            <motion.h1 
              variants={fadeInUp}
              className="font-display text-[2.75rem] md:text-6xl leading-[1.05] tracking-[-0.02em] mt-8"
            >
              Comprehensive <span className="gradient-text">Audit & Assurance</span> Services
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-lg text-muted-foreground mt-8"
            >
              We provide a full spectrum of audit and advisory services designed to ensure financial accuracy, regulatory compliance, and operational efficiency.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          {loading ? (
            <div className="text-center text-muted-foreground">Loading services...</div>
          ) : (
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={stagger}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {services.map((service, i) => {
                const Icon = iconMap[service.icon] || FileCheck
                return (
                  <motion.div key={service.id} variants={fadeInUp}>
                    <Card hover className="h-full p-8">
                      <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mb-6">
                        <Icon size={32} className="text-white" />
                      </div>
                      <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                    </Card>
                  </motion.div>
                )
              })}
            </motion.div>
          )}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-28 bg-muted">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <SectionLabel>Our Process</SectionLabel>
              <h2 className="font-display text-3xl md:text-[3.25rem] leading-[1.15] mt-6">
                How We <span className="gradient-text">Work</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: '01', title: 'Discovery', desc: 'We analyze your business needs and requirements' },
                { step: '02', title: 'Planning', desc: 'Develop a customized audit strategy' },
                { step: '03', title: 'Execution', desc: 'Thorough examination and testing' },
                { step: '04', title: 'Reporting', desc: 'Comprehensive reports with actionable insights' }
              ].map((item, i) => (
                <motion.div key={i} variants={fadeInUp} className="text-center">
                  <div className="text-5xl font-display gradient-text mb-4">{item.step}</div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
          >
            <motion.h2 
              variants={fadeInUp}
              className="font-display text-3xl md:text-[2.5rem] leading-[1.15]"
            >
              Need a Custom Solution?
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-muted-foreground text-lg mt-4"
            >
              Our team is ready to discuss your specific requirements.
            </motion.p>
            <motion.div variants={fadeInUp} className="mt-8">
              <Link to="/contact">
                <Button size="lg" className="group">
                  Get in Touch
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
