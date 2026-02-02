import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react'
import { Button, Card, Input, Textarea, SectionLabel } from '../components/ui'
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

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [company, setCompany] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState(null)

  // handle form submit
  const handleSubmit = async function(e) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    // create data object
    var formData = {
      name: name,
      email: email,
      phone: phone,
      company: company,
      message: message
    }

    try {
      await api.submitContact(formData)
      console.log('form submitted successfully')
      setSuccess(true)
      // clear form
      setName('')
      setEmail('')
      setPhone('')
      setCompany('')
      setMessage('')
    } catch (err) {
      console.log('form error: ' + err.message)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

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
              <SectionLabel pulse>Contact Us</SectionLabel>
            </motion.div>
            <motion.h1 
              variants={fadeInUp}
              className="font-display text-[2.75rem] md:text-6xl leading-[1.05] tracking-[-0.02em] mt-8"
            >
              Let's Start a <span className="gradient-text">Conversation</span>
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-lg text-muted-foreground mt-8"
            >
              Have questions about our services? We're here to help. Reach out to us and we'll get back to you promptly.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid lg:grid-cols-[1fr_1.2fr] gap-12"
          >
            {/* Contact Info */}
            <motion.div variants={fadeInUp}>
              <h2 className="font-display text-2xl mb-8">Get in Touch</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Our Office</h3>
                    <p className="text-muted-foreground">
                      No. 25, Galle Road<br />
                      Colombo 03<br />
                      Sri Lanka
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Phone</h3>
                    <p className="text-muted-foreground">+94 11 234 5678</p>
                    <p className="text-muted-foreground">Mon - Fri, 9am - 5pm IST</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <p className="text-muted-foreground">info@auditsolutions.lk</p>
                    <p className="text-muted-foreground">support@auditsolutions.lk</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div variants={fadeInUp}>
              <Card className="p-8">
                {success == true ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle size={32} className="text-white" />
                    </div>
                    <h3 className="font-display text-2xl mb-4">Message Sent!</h3>
                    <p className="text-muted-foreground mb-6">
                      Thank you for reaching out. We'll get back to you within 24 hours.
                    </p>
                    <Button variant="secondary" onClick={() => setSuccess(false)}>
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <Input
                        label="Full Name"
                        name="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Smith"
                        required
                      />
                      <Input
                        label="Email Address"
                        name="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@company.com"
                        required
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <Input
                        label="Phone Number"
                        name="phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+94 11 000 0000"
                      />
                      <Input
                        label="Company"
                        name="company"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Your Company Name"
                      />
                    </div>
                    <Textarea
                      label="Message"
                      name="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your audit needs..."
                      rows={5}
                      required
                    />

                    {error != null && (
                      <p className="text-red-500 text-sm">{error}</p>
                    )}

                    <Button type="submit" className="w-full" disabled={loading}>
                      {loading == true ? 'Sending...' : 'Send Message'}
                      <Send size={18} />
                    </Button>
                  </form>
                )}
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
