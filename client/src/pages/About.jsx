import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Target, Eye, Award, Users } from 'lucide-react'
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

export default function About() {
  const [content, setContent] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.getAbout()
      .then(setContent)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const values = [
    { icon: Target, title: 'Integrity', desc: 'We uphold the highest ethical standards in all our work' },
    { icon: Eye, title: 'Transparency', desc: 'Clear communication and honest reporting at every step' },
    { icon: Award, title: 'Excellence', desc: 'Committed to delivering exceptional quality in every engagement' },
    { icon: Users, title: 'Partnership', desc: 'Building long-term relationships with our clients' }
  ]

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
            className="grid lg:grid-cols-[1.2fr_0.8fr] gap-16 items-center"
          >
            <div>
              <motion.div variants={fadeInUp}>
                <SectionLabel pulse>About Us</SectionLabel>
              </motion.div>
              <motion.h1 
                variants={fadeInUp}
                className="font-display text-[2.75rem] md:text-6xl leading-[1.05] tracking-[-0.02em] mt-8"
              >
                Building Trust Through{' '}
                <span className="gradient-text">Financial Excellence</span>
              </motion.h1>
              <motion.p 
                variants={fadeInUp}
                className="text-lg text-muted-foreground mt-8 leading-relaxed"
              >
                {content.main?.content || 'Audit Solutions has been providing trusted audit and assurance services for over 15 years. Our team of certified professionals brings expertise across diverse industries, helping businesses navigate complex financial landscapes with confidence.'}
              </motion.p>
            </div>
            <motion.div 
              variants={fadeInUp}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="w-full aspect-square rounded-tl-[4rem] rounded-br-[4rem] bg-gradient-to-br from-accent/10 to-accent-secondary/5 border border-accent/20" />
                <div className="absolute -bottom-6 -left-6 w-32 h-32 gradient-bg rounded-2xl shadow-xl flex items-center justify-center">
                  <span className="font-display text-white text-4xl">15+</span>
                </div>
                <div className="absolute -top-4 -right-4 bg-card border border-border rounded-xl p-4 shadow-lg">
                  <div className="font-display text-2xl gradient-text">500+</div>
                  <div className="text-sm text-muted-foreground">Clients Served</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-foreground text-white relative">
        <div className="absolute inset-0 dot-pattern" />
        <div className="max-w-6xl mx-auto px-6 relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid md:grid-cols-2 gap-12"
          >
            <motion.div variants={fadeInUp}>
              <h2 className="font-display text-3xl mb-6">Our Mission</h2>
              <p className="text-white/70 leading-relaxed">
                {content.mission?.content || 'To provide exceptional audit and assurance services that empower businesses to make informed financial decisions, maintain regulatory compliance, and build stakeholder confidence.'}
              </p>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <h2 className="font-display text-3xl mb-6">Our Vision</h2>
              <p className="text-white/70 leading-relaxed">
                {content.vision?.content || 'To be the most trusted audit partner for businesses seeking financial clarity, integrity, and growth in an ever-evolving economic landscape.'}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-28 md:py-44">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <SectionLabel>Our Values</SectionLabel>
              <h2 className="font-display text-3xl md:text-[3.25rem] leading-[1.15] mt-6">
                What <span className="gradient-text">Drives Us</span>
              </h2>
            </motion.div>

            <motion.div 
              variants={stagger}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {values.map((value, i) => {
                const Icon = value.icon
                return (
                  <motion.div key={i} variants={fadeInUp}>
                    <Card hover className="text-center h-full">
                      <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6">
                        <Icon size={32} className="text-white" />
                      </div>
                      <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                      <p className="text-muted-foreground">{value.desc}</p>
                    </Card>
                  </motion.div>
                )
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-20 bg-muted">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {[
              { value: '50+', label: 'Team Members' },
              { value: '30+', label: 'Certified CPAs' },
              { value: '12', label: 'Industries Served' },
              { value: '98%', label: 'Client Satisfaction' }
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <div className="text-4xl md:text-5xl font-display gradient-text">{stat.value}</div>
                <div className="text-muted-foreground mt-2">{stat.label}</div>
              </motion.div>
            ))}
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
              Want to Learn More About Our Team?
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-muted-foreground text-lg mt-4"
            >
              Get in touch and let us show you how we can help your business.
            </motion.p>
            <motion.div variants={fadeInUp} className="mt-8">
              <Link to="/contact">
                <Button size="lg" className="group">
                  Contact Us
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
