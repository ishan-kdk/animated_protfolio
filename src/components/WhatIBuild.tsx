'use client'

import { motion } from 'framer-motion'
import {
  Globe,
  Smartphone,
  Cpu,
  Database,
  Cloud,
  Shield,
  Layers,
  Wand2
} from 'lucide-react'
import { cn } from '@/lib/utils'

const categories = [
  {
    icon: Globe,
    title: 'Web Applications',
    description: 'Modern, performant web apps built with React, Next.js, and TypeScript. SEO-optimized, accessible, and delightful.',
    projects: ['E-commerce Platforms', 'SaaS Dashboards', 'Progressive Web Apps', 'Real-time Collaboration Tools'],
    color: 'from-blue-400 to-blue-500',
    bgColor: 'bg-blue-400/10',
  },
  {
    icon: Smartphone,
    title: 'Mobile Experiences',
    description: 'Cross-platform mobile apps with React Native. Native performance, smooth animations, offline-first architecture.',
    projects: ['Consumer Apps', 'Enterprise Solutions', 'Healthcare Platforms', 'Social Applications'],
    color: 'from-purple-400 to-purple-500',
    bgColor: 'bg-purple-400/10',
  },
  {
    icon: Cpu,
    title: 'Backend Systems',
    description: 'Scalable APIs and microservices. Node.js, PostgreSQL, Redis, and cloud-native architectures.',
    projects: ['REST/GraphQL APIs', 'Microservices', 'Real-time Systems', 'Event-driven Architecture'],
    color: 'from-orange-400 to-orange-500',
    bgColor: 'bg-orange-400/10',
  },
  {
    icon: Database,
    title: 'Data & Analytics',
    description: 'Data pipelines, visualization, and analytics platforms. Turning raw data into actionable insights.',
    projects: ['Dashboard Systems', 'ETL Pipelines', 'Real-time Analytics', 'ML Integration'],
    color: 'from-emerald-400 to-emerald-500',
    bgColor: 'bg-emerald-400/10',
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    description: 'Infrastructure as code, CI/CD pipelines, and cloud-native deployments. AWS, Vercel, Docker, Kubernetes.',
    projects: ['CI/CD Pipelines', 'Infrastructure as Code', 'Serverless Functions', 'Monitoring & Observability'],
    color: 'from-cyan-400 to-cyan-500',
    bgColor: 'bg-cyan-400/10',
  },
  {
    icon: Shield,
    title: 'Security & Performance',
    description: 'Security-first development, performance optimization, and compliance. OWASP, Web Vitals, accessibility audits.',
    projects: ['Security Audits', 'Performance Optimization', 'Penetration Testing', 'Compliance (GDPR, SOC2)'],
    color: 'from-red-400 to-red-500',
    bgColor: 'bg-red-400/10',
  },
]

export function WhatIBuild() {
  return (
    <section id="what-i-build" className="relative py-24 md:py-32 lg:py-40">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-gold text-gold-300 text-sm font-medium mb-6">
            What I Build
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Crafting <span className="gradient-text">Digital Solutions</span>
          </h2>
          <p className="text-lg md:text-xl text-dark-400 leading-relaxed">
            From concept to deployment, I build full-stack applications that scale.
            Each category represents a domain where I deliver production-ready solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {categories.map((category, index) => (
            <motion.article
              key={category.title}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className={cn(
                'group relative p-8 rounded-2xl glass-gold',
                'hover-lift overflow-hidden',
                category.bgColor
              )}
            >
              <div
                className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: category.color }}
              />

              <div className="relative z-10">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                  style={{ background: category.color }}
                >
                  {(() => {
                    const Icon = category.icon
                    return <Icon className="w-7 h-7 text-dark-950" />
                  })()}
                </motion.div>

                <h3 className="text-xl font-bold text-dark-50 mb-3 group-hover:text-gold-400 transition-colors">
                  {category.title}
                </h3>
                <p className="text-dark-400 leading-relaxed mb-6">
                  {category.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {category.projects.map((project, i) => (
                    <motion.span
                      key={project}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.2 + i * 0.05 }}
                      className="px-3 py-1.5 text-xs font-medium rounded-full glass-gold text-dark-300 border border-gold-400/10"
                    >
                      {project}
                    </motion.span>
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 + index * 0.08 }}
                className="absolute bottom-0 left-0 h-1 w-full origin-left"
                style={{ background: category.color }}
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}