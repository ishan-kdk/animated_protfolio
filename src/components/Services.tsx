'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Rocket,
  BarChart3,
  Layers,
  Zap,
  Shield,
  PenTool,
  GitBranch,
  Cpu,
  CheckCircle,
  ArrowUpRight,
  ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'

const services = [
  {
    icon: Rocket,
    title: 'Full-Stack Development',
    description: 'End-to-end product development from architecture to deployment. Modern stack, scalable patterns, production-ready.',
    features: ['React/Next.js Applications', 'Node.js/TypeScript Backends', 'Database Design & Optimization', 'API Design (REST/GraphQL)', 'Authentication & Authorization', 'Real-time Features'],
    price: 'Starting at $15K',
    timeline: '8-12 weeks',
    color: 'from-blue-400 to-blue-500',
    popular: true,
  },
  {
    icon: BarChart3,
    title: 'Performance Optimization',
    description: 'Make your application blazing fast. Core Web Vitals optimization, bundle analysis, runtime profiling.',
    features: ['Core Web Vitals Audit', 'Bundle Size Optimization', 'Rendering Optimization', 'Caching Strategies', 'Database Query Tuning', 'CDN Configuration'],
    price: 'Starting at $5K',
    timeline: '2-4 weeks',
    color: 'from-emerald-400 to-emerald-500',
    popular: false,
  },
  {
    icon: Layers,
    title: 'Design Systems & UI',
    description: 'Cohesive, accessible component libraries. Tokens, documentation, Storybook, multi-platform support.',
    features: ['Design Token Architecture', 'Component Library (React/Vue)', 'Storybook Documentation', 'Accessibility Compliance', 'Theming & Dark Mode', 'Figma Integration'],
    price: 'Starting at $8K',
    timeline: '4-6 weeks',
    color: 'from-violet-400 to-violet-500',
    popular: false,
  },
  {
    icon: Zap,
    title: 'Creative Engineering',
    description: 'Interactive experiences, animations, and visualizations that delight. WebGL, Canvas, GSAP, Framer Motion.',
    features: ['Custom Animations', 'WebGL/Three.js Experiences', 'Data Visualizations', 'Interactive Storytelling', 'Micro-interactions', 'Scroll-based Effects'],
    price: 'Starting at $10K',
    timeline: '4-8 weeks',
    color: 'from-orange-400 to-orange-500',
    popular: false,
  },
  {
    icon: Shield,
    title: 'Security & Compliance',
    description: 'Security-first development. OWASP compliance, penetration testing, secure code review, audit preparation.',
    features: ['Security Audits', 'OWASP Top 10 Mitigation', 'Penetration Testing', 'Dependency Scanning', 'Compliance (SOC2, GDPR)', 'Secure Architecture Review'],
    price: 'Starting at $7K',
    timeline: '3-5 weeks',
    color: 'from-red-400 to-red-500',
    popular: false,
  },
  {
    icon: PenTool,
    title: 'Technical Advisory',
    description: 'Strategic guidance for technical decisions. Architecture reviews, team mentoring, technology selection.',
    features: ['Architecture Reviews', 'Technology Evaluation', 'Team Mentoring', 'Code Review Process', 'Technical Strategy', 'Hiring Guidance'],
    price: '$300/hr',
    timeline: 'Flexible',
    color: 'from-cyan-400 to-cyan-500',
    popular: false,
  },
]

export function Services() {
  const [selectedService, setSelectedService] = useState<number | null>(null)
  const [dashboardMetrics, setDashboardMetrics] = useState({
    requests: 0,
    latency: 0,
    errors: 0,
    uptime: 99.99,
  })

  // Animate dashboard metrics
  useEffect(() => {
    const interval = setInterval(() => {
      setDashboardMetrics(prev => ({
        requests: prev.requests + Math.floor(Math.random() * 50) + 10,
        latency: Math.max(10, Math.min(200, prev.latency + (Math.random() - 0.5) * 20)),
        errors: Math.max(0, prev.errors + Math.floor((Math.random() - 0.95) * 5)),
        uptime: Math.min(100, Math.max(99.9, prev.uptime + (Math.random() - 0.5) * 0.01)),
      }))
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section id="services" className="relative py-24 md:py-32 lg:py-40">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-gold text-gold-300 text-sm font-medium mb-6">
            Services
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            How I Can <span className="gradient-text">Help You Build</span>
          </h2>
          <p className="text-lg md:text-xl text-dark-400 leading-relaxed">
            From concept to production, I offer specialized services to bring your vision to life.
            Each engagement is tailored to your unique challenges and goals.
          </p>
        </motion.div>

        {/* Live Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16 rounded-2xl glass-gold border border-gold-400/20 overflow-hidden"
        >
          <div className="p-6 border-b border-gold-400/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <span className="text-sm font-medium text-dark-400 font-mono">Live Performance Dashboard</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-dark-500">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span>Real-time</span>
            </div>
          </div>
          <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gold-400 font-mono tabular-nums">
                {dashboardMetrics.requests.toLocaleString()}
              </div>
              <div className="text-xs text-dark-500 mt-1">Requests/min</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-emerald-400 font-mono tabular-nums">
                {dashboardMetrics.latency.toFixed(0)}ms
              </div>
              <div className="text-xs text-dark-500 mt-1">Avg Latency</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-red-400 font-mono tabular-nums">
                {dashboardMetrics.errors}
              </div>
              <div className="text-xs text-dark-500 mt-1">Errors/hr</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-cyan-400 font-mono tabular-nums">
                {dashboardMetrics.uptime.toFixed(2)}%
              </div>
              <div className="text-xs text-dark-500 mt-1">Uptime</div>
            </div>
          </div>
        </motion.div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className={cn(
                'group relative rounded-2xl glass-gold overflow-hidden',
                'bg-gradient-to-br from-dark-800/50 to-dark-900/50',
                'border border-gold-400/10',
                'hover-lift'
              )}
            >
              <div
                className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: service.color }}
              />

              <div className="relative z-10 p-6">
                <div className="flex items-start justify-between mb-4">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: service.color }}
                  >
                    {(() => {
                      const Icon = service.icon
                      return <Icon className="w-6 h-6 text-dark-950" />
                    })()}
                  </motion.div>

                  {service.popular && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
                      className="px-2 py-1 text-xs font-bold rounded-full"
                      style={{ background: service.color, color: '#020617' }}
                    >
                      Most Popular
                    </motion.span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-dark-50 mb-3 group-hover:text-gold-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-dark-400 leading-relaxed mb-6">
                  {service.description}
                </p>

                <ul className="space-y-3 mb-6" role="list">
                  {service.features.map((feature, i) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.2 + i * 0.05 }}
                      className="flex items-center gap-2 text-sm text-dark-300"
                    >
                      <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: service.color.split(' ')[0].replace('from-', '').replace('-400', '-400') }} />
                      {feature}
                    </motion.li>
                  ))}
                </ul>

                <div className="flex items-center justify-between pt-4 border-t border-gold-400/10">
                  <div>
                    <div className="text-2xl font-bold text-dark-50">{service.price}</div>
                    <div className="text-xs text-dark-500">{service.timeline}</div>
                  </div>
                  <motion.button
                    onClick={() => setSelectedService(index)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 rounded-lg glass-gold text-sm font-medium text-gold-400 hover:bg-gold-400/10 transition-colors flex items-center gap-1"
                  >
                    Details
                    <ChevronRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>

              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 + index * 0.08 }}
                className="absolute bottom-0 left-0 h-1 w-full origin-left"
                style={{ background: service.color }}
              />
            </motion.article>
          ))}
        </div>

        {/* Service Modal */}
        <AnimatePresence>
          {selectedService !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-950/90 backdrop-blur-sm"
              onClick={() => setSelectedService(null)}
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3 }}
                className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-gold border border-gold-400/20 rounded-2xl"
                onClick={e => e.stopPropagation()}
              >
                <div className="p-6 border-b border-gold-400/10 flex items-start justify-between">
                  <div>
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                      style={{ background: services[selectedService].color }}
                    >
                      {(() => {
                        const Icon = services[selectedService].icon
                        return <Icon className="w-6 h-6 text-dark-950" />
                      })()}
                    </motion.div>
                    <h2 id="service-modal-title" className="text-2xl font-bold text-dark-50">
                      {services[selectedService].title}
                    </h2>
                  </div>
                  <motion.button
                    onClick={() => setSelectedService(null)}
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 rounded-lg glass-gold hover:bg-gold-400/10 transition-colors text-gold-400"
                    aria-label="Close modal"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </motion.button>
                </div>

                <div className="p-6 space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-dark-50 mb-3">What&apos;s Included</h3>
                    <ul className="space-y-2" role="list">
                      {services[selectedService].features.map((feature, i) => (
                        <motion.li
                          key={feature}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2, delay: i * 0.03 }}
                          className="flex items-center gap-2 text-dark-300"
                        >
                          <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: services[selectedService].color.split(' ')[0].replace('from-', '').replace('-400', '-400') }} />
                          {feature}
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gold-400/10">
                    <div className="p-4 rounded-xl glass-gold">
                      <div className="text-xs font-medium text-dark-500 uppercase tracking-wider mb-1">Investment</div>
                      <div className="text-2xl font-bold text-gold-400">{services[selectedService].price}</div>
                    </div>
                    <div className="p-4 rounded-xl glass-gold">
                      <div className="text-xs font-medium text-dark-500 uppercase tracking-wider mb-1">Timeline</div>
                      <div className="text-2xl font-bold text-gold-400">{services[selectedService].timeline}</div>
                    </div>
                  </div>

                  <motion.button
                    onClick={() => setSelectedService(null)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3 px-6 rounded-xl font-medium text-dark-950"
                    style={{ background: services[selectedService].color }}
                  >
                    Start a Conversation
                    <ArrowUpRight className="ml-2 w-5 h-5 inline" />
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}