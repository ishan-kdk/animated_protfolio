'use client'

import { motion } from 'framer-motion'
import { Lightbulb, Zap, Heart, Target, Code2, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

const principles = [
  {
    icon: Lightbulb,
    title: 'Clarity Over Cleverness',
    description: 'Code is read more than written. I prioritize readable, maintainable solutions over clever one-liners.',
    color: 'from-gold-400 to-gold-500',
  },
  {
    icon: Zap,
    title: 'Performance by Default',
    description: 'Every millisecond counts. I optimize from the start—lazy loading, code splitting, and efficient rendering.',
    color: 'from-orange-400 to-orange-500',
  },
  {
    icon: Heart,
    title: 'Accessibility First',
    description: 'The web is for everyone. Semantic HTML, ARIA labels, keyboard navigation, and color contrast are non-negotiable.',
    color: 'from-rose-400 to-rose-500',
  },
  {
    icon: Target,
    title: 'Purposeful Animation',
    description: 'Motion guides attention, provides feedback, and delights—never distracts. Every animation serves a purpose.',
    color: 'from-violet-400 to-violet-500',
  },
  {
    icon: Code2,
    title: 'Type Safety Always',
    description: 'TypeScript catches bugs before they ship. Strict types, discriminated unions, and exhaustive checking.',
    color: 'from-blue-400 to-blue-500',
  },
  {
    icon: Sparkles,
    title: 'Delight in Details',
    description: 'Micro-interactions, thoughtful empty states, smooth transitions—the details separate good from great.',
    color: 'from-emerald-400 to-emerald-500',
  },
]

export function Philosophy() {
  return (
    <section id="philosophy" className="relative py-24 md:py-32 lg:py-40">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-gold text-gold-300 text-sm font-medium mb-6">
            My Philosophy
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Principles That{' '}
            <span className="gradient-text">Guide Every Line</span>
          </h2>
          <p className="text-lg md:text-xl text-dark-400 leading-relaxed">
            Great software isn&apos;t just functional—it&apos;s crafted. These principles shape every decision,
            from architecture to the smallest interaction.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {principles.map((principle, index) => (
            <motion.article
              key={principle.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={cn(
                'group relative p-8 rounded-2xl glass-gold',
                'hover-lift overflow-hidden'
              )}
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: principle.color }} />

              <div className="relative z-10">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                  style={{ background: principle.color }}
                >
                  <principle.icon className="w-7 h-7 text-dark-950" />
                </motion.div>

                <h3 className="text-xl font-bold text-dark-50 mb-3 group-hover:text-gold-400 transition-colors">
                  {principle.title}
                </h3>
                <p className="text-dark-400 leading-relaxed">
                  {principle.description}
                </p>
              </div>

              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                className="absolute bottom-0 left-0 h-1 w-full origin-left"
                style={{ background: principle.color }}
              />
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl glass-gold border border-gold-400/20">
            <Code2 className="w-6 h-6 text-gold-400" />
            <span className="text-dark-300 font-medium">
              Want to know more? Check out my <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gold-400 hover:underline">GitHub</a> or <a href="#contact" className="text-gold-400 hover:underline">reach out</a>.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}