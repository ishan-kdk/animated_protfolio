'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, ChevronDown, ChevronUp, Brain, Code, Server, Database, Cloud, Globe, Terminal, TestTube } from 'lucide-react'
import { cn } from '@/lib/utils'

const skillCategories = [
  {
    category: 'Frontend',
    icon: Code,
    color: 'from-blue-400 to-blue-500',
    skills: [
      { name: 'React', level: 95, description: 'Hooks, Context, Suspense, Server Components' },
      { name: 'Next.js', level: 90, description: 'App Router, SSR, SSG, ISR, Middleware' },
      { name: 'TypeScript', level: 95, description: 'Advanced types, generics, type inference' },
      { name: 'Tailwind CSS', level: 90, description: 'Utility-first, custom configs, design systems' },
      { name: 'Framer Motion', level: 85, description: 'Animations, gestures, layout transitions' },
      { name: 'GSAP', level: 80, description: 'Complex timelines, ScrollTrigger, morphing' },
      { name: 'Three.js', level: 70, description: 'WebGL, shaders, post-processing' },
      { name: 'Web Components', level: 75, description: 'Shadow DOM, custom elements, slots' },
    ],
  },
  {
    category: 'Backend',
    icon: Server,
    color: 'from-orange-400 to-orange-500',
    skills: [
      { name: 'Node.js', level: 90, description: 'Express, Fastify, native modules' },
      { name: 'PostgreSQL', level: 85, description: 'Advanced queries, indexing, partitioning' },
      { name: 'Redis', level: 80, description: 'Caching, pub/sub, streams, clustering' },
      { name: 'GraphQL', level: 80, description: 'Apollo, schema stitching, subscriptions' },
      { name: 'REST APIs', level: 90, description: 'OpenAPI, versioning, rate limiting' },
      { name: 'Prisma', level: 85, description: 'ORM, migrations, type-safe queries' },
      { name: 'WebSockets', level: 75, description: 'Socket.io, real-time communication' },
      { name: 'Message Queues', level: 70, description: 'RabbitMQ, Kafka, event-driven systems' },
    ],
  },
  {
    category: 'DevOps & Cloud',
    icon: Cloud,
    color: 'from-cyan-400 to-cyan-500',
    skills: [
      { name: 'AWS', level: 75, description: 'Lambda, ECS, RDS, CloudFront, IAM' },
      { name: 'Vercel', level: 90, description: 'Edge functions, ISR, analytics' },
      { name: 'Docker', level: 85, description: 'Multi-stage builds, compose, swarm' },
      { name: 'Kubernetes', level: 70, description: 'Helm, operators, service mesh' },
      { name: 'GitHub Actions', level: 90, description: 'CI/CD, matrix builds, custom actions' },
      { name: 'Terraform', level: 70, description: 'IaC, modules, state management' },
      { name: 'Monitoring', level: 80, description: 'Datadog, Sentry, Prometheus, Grafana' },
      { name: 'Edge Computing', level: 75, description: 'Cloudflare Workers, edge functions' },
    ],
  },
  {
    category: 'Testing & Quality',
    icon: TestTube,
    color: 'from-emerald-400 to-emerald-500',
    skills: [
      { name: 'Vitest', level: 90, description: 'Unit, integration, snapshot testing' },
      { name: 'Playwright', level: 85, description: 'E2E, visual regression, cross-browser' },
      { name: 'Testing Library', level: 90, description: 'React, DOM, user-event testing' },
      { name: 'ESLint/Prettier', level: 95, description: 'Custom rules, auto-fix, formatting' },
      { name: 'TypeScript Strict', level: 95, description: 'Strict mode, exhaustive checking' },
      { name: 'Husky', level: 85, description: 'Git hooks, commit linting, pre-push' },
      { name: 'Storybook', level: 80, description: 'Component docs, visual testing, addons' },
      { name: 'Accessibility', level: 85, description: 'axe, WAVE, manual testing, WCAG' },
    ],
  },
]

export function Skills() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '-50px' }
    )

    const cards = containerRef.current?.querySelectorAll('.skill-card')
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  const toggleCategory = (category: string) => {
    setExpandedCategory(expandedCategory === category ? null : category)
  }

  return (
    <section id="skills" className="relative py-24 md:py-32 lg:py-40">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-gold text-gold-300 text-sm font-medium mb-6">
            Technical Skills
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Tools & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-lg md:text-xl text-dark-400 leading-relaxed">
            A curated toolkit built through years of shipping production applications.
            Click any category to explore the depth.
          </p>
        </motion.div>

        <div
          ref={containerRef}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
          role="list"
          aria-label="Skill categories"
        >
          {skillCategories.map((cat, catIndex) => (
            <motion.article
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: catIndex * 0.1 }}
              className={cn(
                'skill-card group relative rounded-2xl glass-gold overflow-hidden',
                'bg-gradient-to-br from-dark-800/50 to-dark-900/50',
                'border border-gold-400/10'
              )}
              role="listitem"
            >
              <div
                className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: cat.color }}
              />

              <div className="relative z-10 p-6">
                <div className="flex items-start justify-between mb-6">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: cat.color }}
                  >
                    <cat.icon className="w-6 h-6 text-dark-950" />
                  </motion.div>

                  <motion.button
                    onClick={() => toggleCategory(cat.category)}
                    className="p-2 rounded-lg glass-gold hover:bg-gold-400/10 transition-colors"
                    aria-expanded={expandedCategory === cat.category}
                    aria-controls={`${cat.category}-skills`}
                    aria-label={`${expandedCategory === cat.category ? 'Collapse' : 'Expand'} ${cat.category} skills`}
                  >
                    <AnimatePresence mode="wait">
                      {expandedCategory === cat.category ? (
                        <motion.div
                          key="up"
                          initial={{ rotate: -180 }}
                          animate={{ rotate: 0 }}
                          exit={{ rotate: 180 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronUp className="w-5 h-5 text-gold-400" />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="down"
                          initial={{ rotate: 0 }}
                          animate={{ rotate: 0 }}
                          exit={{ rotate: -180 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown className="w-5 h-5 text-gold-400" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </div>

                <h3 className="text-xl font-bold text-dark-50 mb-2">{cat.category}</h3>
                <p className="text-sm text-dark-500 mb-6 line-clamp-2">
                  {cat.skills.length} technologies • Click to expand
                </p>

                <AnimatePresence mode="wait">
                  {expandedCategory === cat.category && (
                    <motion.div
                      key={`${cat.category}-expanded`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      id={`${cat.category}-skills`}
                      className="overflow-hidden"
                    >
                      <div className="space-y-3 pt-4 border-t border-gold-400/10">
                        {cat.skills.map((skill, skillIndex) => (
                          <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.2, delay: skillIndex * 0.03 }}
                            className="group relative"
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-dark-300 group-hover:text-gold-400 transition-colors">
                                {skill.name}
                              </span>
                              <span className="text-xs font-bold text-gold-400">
                                {skill.level}%
                              </span>
                            </div>
                            <div className="h-2 bg-dark-800 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${skill.level}%` }}
                                viewport={{ once: true, margin: '-20px' }}
                                transition={{ duration: 1, delay: 0.3 + skillIndex * 0.05, ease: 'easeOut' }}
                                className="h-full rounded-full"
                                style={{ background: cat.color }}
                              />
                            </div>
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              transition={{ duration: 0.2, delay: 0.1 }}
                              className="mt-1 text-xs text-dark-500 line-clamp-1"
                            >
                              {skill.description}
                            </motion.p>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 + catIndex * 0.1 }}
                  className="absolute bottom-0 left-0 h-1 w-full origin-left"
                  style={{ background: cat.color }}
                />
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl glass-gold border border-gold-400/20">
            <Brain className="w-6 h-6 text-gold-400" />
            <span className="text-dark-300 font-medium">
              Always learning. Currently exploring: <span className="text-gold-400">Rust, WebAssembly, AI/ML integration</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}