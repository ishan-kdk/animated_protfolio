'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Mail,
  X,
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
  MessageSquare,
  MapPin,
  Clock,
  Sparkles,
  Zap,
} from 'lucide-react'
import { Github, Linkedin } from '@/components/BrandIcons'
import { cn } from '@/lib/utils'

const formFields = [
  { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Your name', icon: null, required: true },
  { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com', icon: Mail, required: true },
  { name: 'company', label: 'Company (Optional)', type: 'text', placeholder: 'Your company', icon: null, required: false },
  { name: 'projectType', label: 'Project Type', type: 'select', placeholder: 'Select project type', icon: null, required: true, options: [
    { value: '', label: 'Select a project type' },
    { value: 'fullstack', label: 'Full-Stack Application' },
    { value: 'performance', label: 'Performance Optimization' },
    { value: 'design-system', label: 'Design System / UI Library' },
    { value: 'creative', label: 'Creative Engineering / WebGL' },
    { value: 'security', label: 'Security Audit / Compliance' },
    { value: 'advisory', label: 'Technical Advisory / Consulting' },
    { value: 'other', label: 'Something Else' },
  ]},
  { name: 'budget', label: 'Budget Range', type: 'select', placeholder: 'Select budget range', icon: null, required: true, options: [
    { value: '', label: 'Select budget range' },
    { value: 'under-10k', label: 'Under $10K' },
    { value: '10k-25k', label: '$10K - $25K' },
    { value: '25k-50k', label: '$25K - $50K' },
    { value: '50k-100k', label: '$50K - $100K' },
    { value: '100k+', label: '$100K+' },
    { value: 'not-sure', label: 'Not Sure Yet' },
  ]},
  { name: 'timeline', label: 'Desired Timeline', type: 'select', placeholder: 'Select timeline', icon: null, required: true, options: [
    { value: '', label: 'Select timeline' },
    { value: 'asap', label: 'ASAP' },
    { value: '1-month', label: 'Within 1 Month' },
    { value: '2-3-months', label: '2-3 Months' },
    { value: '3-6-months', label: '3-6 Months' },
    { value: '6-months+', label: '6+ Months' },
    { value: 'flexible', label: 'Flexible' },
  ]},
  { name: 'message', label: 'Project Details', type: 'textarea', placeholder: 'Tell me about your project, goals, challenges, and anything else I should know...', icon: MessageSquare, required: true, rows: 6 },
]

const contactInfo = [
  { icon: Mail, title: 'Email', value: 'hello@example.com', href: 'mailto:hello@example.com', description: 'Best for project inquiries' },
  { icon: Github, title: 'GitHub', value: '@username', href: 'https://github.com/username', description: 'Open source & code samples' },
  { icon: Linkedin, title: 'LinkedIn', value: 'linkedin.com/in/username', href: 'https://linkedin.com/in/username', description: 'Professional network' },
  { icon: X, title: 'X', value: '@username', href: 'https://x.com/username', description: 'Tech thoughts & updates' },
]

export function Contact() {
  const [formData, setFormData] = useState<Record<string, string>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [submitMessage, setSubmitMessage] = useState('')
  const [particleCount, setParticleCount] = useState(0)
  const formRef = useRef<HTMLFormElement>(null)
  const particlesRef = useRef<Array<{ x: number; y: number; size: number; opacity: number; speed: number }>>([])

  // Generate floating particles for background effect
  useEffect(() => {
    const particles = Array.from({ length: 20 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      opacity: Math.random() * 0.5 + 0.1,
      speed: Math.random() * 0.5 + 0.2,
    }))
    particlesRef.current = particles
    setParticleCount(particles.length)
  }, [])

  // Animate particles
  useEffect(() => {
    const interval = setInterval(() => {
      particlesRef.current = particlesRef.current.map(p => ({
        ...p,
        y: p.y - p.speed,
        x: p.x + Math.sin(Date.now() / 1000 + p.y) * 0.1,
        opacity: p.y < 0 ? Math.random() * 0.5 + 0.1 : p.opacity,
      })).map(p => p.y < 0 ? { ...p, y: 100, x: Math.random() * 100 } : p)
      setParticleCount(particlesRef.current.length)
    }, 50)
    return () => clearInterval(interval)
  }, [])

  const validateField = (name: string, value: string) => {
    const field = formFields.find(f => f.name === name)
    if (!field) return ''

    if (field.required && !value.trim()) {
      return `${field.label} is required`
    }

    if (name === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return 'Please enter a valid email address'
    }

    if (name === 'message' && value && value.trim().length < 20) {
      return 'Please provide more details (at least 20 characters)'
    }

    return ''
  }

  const handleChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }))
    if (touched[name]) {
      const error = validateField(name, value)
      setErrors(prev => ({ ...prev, [name]: error }))
    }
  }

  const handleBlur = (name: string) => {
    setTouched(prev => ({ ...prev, [name]: true }))
    const error = validateField(name, formData[name] || '')
    setErrors(prev => ({ ...prev, [name]: error }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate all fields
    const newErrors: Record<string, string> = {}
    let hasErrors = false

    formFields.forEach(field => {
      const error = validateField(field.name, formData[field.name] || '')
      if (error) {
        newErrors[field.name] = error
        hasErrors = true
      }
    })

    setErrors(newErrors)
    setTouched(formFields.reduce((acc, f) => ({ ...acc, [f.name]: true }), {}))

    if (hasErrors) return

    setSubmitStatus('submitting')
    setSubmitMessage('')

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Simulate success (90% success rate)
    if (Math.random() > 0.1) {
      setSubmitStatus('success')
      setSubmitMessage('Thanks for reaching out! I\'ll get back to you within 24 hours.')
      setFormData({})
      setTouched({})
    } else {
      setSubmitStatus('error')
      setSubmitMessage('Something went wrong. Please try again or email me directly.')
    }
  }

  const getFieldComponent = (field: typeof formFields[0]) => {
    const error = touched[field.name] ? errors[field.name] : ''
    const hasError = !!error

    const commonProps = {
      value: formData[field.name] || '',
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
        handleChange(field.name, e.target.value),
      onBlur: () => handleBlur(field.name),
      className: cn(
        'w-full px-4 py-3 rounded-xl glass-gold border transition-all duration-200',
        'bg-dark-800/50 backdrop-blur-sm',
        'text-dark-50 placeholder-dark-500',
        'focus:outline-none focus:ring-2 focus:ring-gold-400/50',
        hasError
          ? 'border-red-400/50 focus:ring-red-400/50'
          : 'border-gold-400/10 hover:border-gold-400/30',
      ),
      'aria-invalid': hasError,
      'aria-describedby': hasError ? `${field.name}-error` : undefined,
    }

    if (field.type === 'textarea') {
      return (
        <motion.textarea
          {...commonProps}
          rows={field.rows}
          style={{ resize: 'vertical', minHeight: '120px' }}
        />
      )
    }

    if (field.type === 'select') {
      return (
        <motion.select {...commonProps}>
          {field.options?.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </motion.select>
      )
    }

    return <motion.input {...commonProps} type={field.type} />
  }

  return (
    <section id="contact" className="relative py-24 md:py-32 lg:py-40 overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {Array.from({ length: particleCount }).map((_, i) => {
          const p = particlesRef.current[i]
          if (!p) return null
          return (
            <motion.div
              key={i}
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                opacity: p.opacity,
                background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
              }}
              className="absolute rounded-full"
              animate={{ opacity: [p.opacity, p.opacity * 0.5, p.opacity] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.1 }}
            />
          )
        })}
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5" aria-hidden="true" style={{
        backgroundImage: `
          linear-gradient(rgba(251,191,36,0.1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(251,191,36,0.1) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }} />

      <div className="container-max section-padding relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-gold text-gold-300 text-sm font-medium mb-6">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Let\'s Build <span className="gradient-text">Something Great</span>
          </h2>
          <p className="text-lg md:text-xl text-dark-400 leading-relaxed">
            Have a project in mind? I\'d love to hear about it. Fill out the form and I\'ll get back to you
            within 24 hours with thoughts on approach, timeline, and next steps.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-12"
          >
            <div className="space-y-6">
              {contactInfo.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="group flex items-start gap-4 p-5 rounded-2xl glass-gold border border-gold-400/10 hover:border-gold-400/30 hover-lift transition-all duration-300"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 glass-gold border border-gold-400/20 text-gold-400"
                  >
                    {(() => {
                      const Icon = item.icon
                      return <Icon className="w-5 h-5" />
                    })()}
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-dark-50 group-hover:text-gold-400 transition-colors">
                      {item.title}
                    </h3>
                    <a
                      href={item.href}
                      className="text-gold-400 hover:text-gold-300 transition-colors font-mono text-sm break-all"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.value}
                    </a>
                    <p className="text-xs text-dark-500 mt-1">{item.description}</p>
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="p-1 rounded-lg glass-gold text-gold-400/50 group-hover:text-gold-400 transition-colors"
                  >
                    <Zap className="w-4 h-4" />
                  </motion.div>
                </motion.div>
              ))}
            </div>

            {/* Availability Status */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="p-6 rounded-2xl glass-gold border border-gold-400/20 bg-gradient-to-r from-gold-400/10 to-gold-500/5"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-semibold text-dark-50">Currently Available for New Projects</span>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-dark-400">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-gold-400" />
                  <span>Response within 24 hours</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-gold-400" />
                  <span>Remote-first, global clients</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-gold-400" />
                  <span>Selective engagements</span>
                </div>
              </div>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="p-4 rounded-xl glass-gold border border-gold-400/10 text-center">
                <div className="text-2xl font-bold text-gold-400 font-mono">50+</div>
                <div className="text-xs text-dark-500 mt-1">Projects Delivered</div>
              </div>
              <div className="p-4 rounded-xl glass-gold border border-gold-400/10 text-center">
                <div className="text-2xl font-bold text-gold-400 font-mono">98%</div>
                <div className="text-xs text-dark-500 mt-1">Client Satisfaction</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative"
          >
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Form Fields */}
              {formFields.map((field, index) => (
                <motion.div
                  key={field.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.15 + index * 0.05 }}
                  className="relative"
                >
                  <label
                    htmlFor={field.name}
                    className="block text-sm font-medium text-dark-300 mb-2 flex items-center gap-1.5"
                  >
                    {field.icon && <field.icon className="w-4 h-4 text-gold-400" />}
                    {field.label}
                    {field.required && <span className="text-gold-400" aria-hidden="true">*</span>}
                  </label>
                  <div className="relative">
                    {getFieldComponent(field)}
                    {touched[field.name] && errors[field.name] && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute bottom-full left-0 mb-1 flex items-center gap-1 text-red-400 text-sm"
                        role="alert"
                        id={`${field.name}-error`}
                      >
                        <AlertCircle className="w-3 h-3 flex-shrink-0" />
                        <span>{errors[field.name]}</span>
                      </motion.div>
                    )}
                    {touched[field.name] && !errors[field.name] && formData[field.name] && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-400">
                        <CheckCircle className="w-5 h-5" />
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={submitStatus === 'submitting'}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  'w-full py-4 px-6 rounded-xl font-semibold text-dark-950 flex items-center justify-center gap-2',
                  'transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gold-400/50 focus:ring-offset-2 focus:ring-offset-dark-950',
                  submitStatus === 'submitting' ? 'opacity-70 cursor-wait' : 'hover-lift'
                )}
                style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }}
              >
                <AnimatePresence mode="wait">
                  {submitStatus === 'submitting' ? (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="flex items-center gap-2"
                    >
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Sending...</span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="default"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="flex items-center gap-2"
                    >
                      <span>Send Message</span>
                      <Send className="w-5 h-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Status Message */}
              <AnimatePresence>
                {(submitStatus === 'success' || submitStatus === 'error') && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    className={cn(
                      'mt-4 p-4 rounded-xl flex items-start gap-3',
                      submitStatus === 'success'
                        ? 'bg-emerald-400/10 border border-emerald-400/30 text-emerald-400'
                        : 'bg-red-400/10 border border-red-400/30 text-red-400'
                    )}
                    role="alert"
                  >
                    {submitStatus === 'success' ? (
                      <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    )}
                    <p className="text-sm">{submitMessage}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Form Footer */}
              <p className="text-xs text-dark-500 text-center">
                By submitting this form, you agree to our{' '}
                <a href="#" className="text-gold-400 hover:text-gold-300 underline">Privacy Policy</a>
                {' '}and{' '}
                <a href="#" className="text-gold-400 hover:text-gold-300 underline">Terms of Service</a>
                {'. No spam, ever.'}
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}