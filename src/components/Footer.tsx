'use client'

import { motion } from 'framer-motion'
import {
  X,
  Mail,
  ArrowUpRight,
  Heart,
  Sparkles,
  Code2,
  Globe,
  Zap,
} from 'lucide-react'
import { Github, Linkedin } from '@/components/BrandIcons'
import { cn } from '@/lib/utils'

const footerLinks = {
  navigate: [
    { label: 'Home', href: '#hero' },
    { label: 'Philosophy', href: '#philosophy' },
    { label: 'What I Build', href: '#what-i-build' },
    { label: 'Skills', href: '#skills' },
    { label: 'Services', href: '#services' },
    { label: 'Certificates', href: '#certificates' },
    { label: 'Contact', href: '#contact' },
  ],
  resources: [
    { label: 'Blog', href: '/blog' },
    { label: 'Open Source', href: '/opensource' },
    { label: 'Tools & Configs', href: '/tools' },
    { label: 'Reading List', href: '/reading' },
    { label: 'Newsletter', href: '/newsletter' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
    { label: 'Accessibility', href: '/accessibility' },
  ],
}

const socialLinks = [
  { icon: Github, href: 'https://github.com/username', label: 'GitHub', color: 'hover:text-white' },
  { icon: Linkedin, href: 'https://linkedin.com/in/username', label: 'LinkedIn', color: 'hover:text-blue-400' },
  { icon: X, href: 'https://x.com/username', label: 'X', color: 'hover:text-cyan-400' },
  { icon: Mail, href: 'mailto:hello@example.com', label: 'Email', color: 'hover:text-gold-400' },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="footer" className="relative border-t border-gold-400/10">
      {/* Background gradient mesh */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-950 via-dark-900 to-dark-950" />
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10" style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }} />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-10" style={{ background: 'linear-gradient(135deg, #06b6d4, #0891b2)' }} />
      </div>

      <div className="container-max section-padding relative">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-12 mb-16">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1 md:col-span-2"
          >
            <div className="flex items-center gap-3 mb-6">
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }}
              >
                <Code2 className="w-5 h-5 text-dark-950" />
              </motion.div>
              <span className="text-xl font-bold text-dark-50 tracking-tight">DevPortfolio</span>
            </div>

            <p className="text-dark-400 leading-relaxed mb-6 max-w-xs">
              Crafting exceptional digital experiences through code, creativity, and engineering excellence.
              Building the future, one commit at a time.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social, i) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.05 }}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className={cn(
                    'w-10 h-10 rounded-xl flex items-center justify-center glass-gold border border-gold-400/10',
                    'text-dark-400 transition-colors duration-200',
                    social.color
                  )}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            aria-label="Main navigation"
          >
            <h3 className="font-semibold text-dark-50 mb-4 tracking-wide uppercase text-xs">Navigate</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.navigate.map((link, i) => (
                <motion.li key={link.label} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: 0.15 + i * 0.03 }}>
                  <a
                    href={link.href}
                    className="text-dark-400 hover:text-gold-400 transition-colors duration-200 text-sm flex items-center gap-2 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>

          {/* Resources */}
          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
            aria-label="Resources"
          >
            <h3 className="font-semibold text-dark-50 mb-4 tracking-wide uppercase text-xs">Resources</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.resources.map((link, i) => (
                <motion.li key={link.label} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: 0.15 + i * 0.03 }}>
                  <a
                    href={link.href}
                    className="text-dark-400 hover:text-gold-400 transition-colors duration-200 text-sm flex items-center gap-2 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>

          {/* Legal */}
          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            aria-label="Legal"
          >
            <h3 className="font-semibold text-dark-50 mb-4 tracking-wide uppercase text-xs">Legal</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.legal.map((link, i) => (
                <motion.li key={link.label} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: 0.15 + i * 0.03 }}>
                  <a
                    href={link.href}
                    className="text-dark-500 hover:text-dark-400 transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>

          {/* Newsletter / CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="md:col-span-2 lg:col-span-1"
          >
            <h3 className="font-semibold text-dark-50 mb-4 tracking-wide uppercase text-xs">Stay Updated</h3>
            <p className="text-dark-400 text-sm mb-6 max-w-xs">
              Occasional updates on new projects, articles, and insights. No spam, unsubscribe anytime.
            </p>
            <form className="flex flex-col sm:flex-row gap-2" action="#" method="POST">
              <label htmlFor="footer-email" className="sr-only">Email address</label>
              <input
                type="email"
                id="footer-email"
                name="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl glass-gold border border-gold-400/10 bg-dark-800/50 text-dark-50 placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-gold-400/50 transition-all"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl font-medium text-dark-950 whitespace-nowrap transition-all duration-200 hover-lift focus:outline-none focus:ring-2 focus:ring-gold-400/50 focus:ring-offset-2 focus:ring-offset-dark-950"
                style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }}
              >
                Subscribe
                <ArrowUpRight className="ml-2 w-4 h-4 inline" />
              </button>
            </form>
            <p className="text-xs text-dark-600 mt-3">By subscribing, you agree to our <a href="/privacy" className="text-gold-400 hover:text-gold-300 underline">Privacy Policy</a>.</p>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full h-px mb-8"
          style={{ background: 'linear-gradient(90deg, transparent, #fbbf24, transparent)' }}
          aria-hidden="true"
        />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-dark-500 text-sm"
          >
            © {currentYear} DevPortfolio. Built with
            <span className="flex items-center gap-1 ml-1">
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-red-400"
              >
                <Heart className="w-3.5 h-3.5" />
              </motion.span>
              <span className="text-gold-400 font-medium">Passion</span>
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.3 }}
                className="text-gold-400"
              >
                <Sparkles className="w-3.5 h-3.5" />
              </motion.span>
              <span className="text-gold-400 font-medium">Code</span>
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.6 }}
                className="text-cyan-400"
              >
                <Zap className="w-3.5 h-3.5" />
              </motion.span>
              <span className="text-cyan-400 font-medium">Creativity</span>
            </span>
            {' '}and modern web technologies.
          </motion.p>

          {/* Back to Top */}
          <motion.a
            href="#hero"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ y: -3, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-3 rounded-xl glass-gold border border-gold-400/10 text-gold-400 hover:bg-gold-400/10 transition-all duration-200"
            aria-label="Back to top"
          >
            <ArrowUpRight className="w-5 h-5" />
          </motion.a>
        </div>

        {/* Tech Stack Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-2 text-xs"
          aria-label="Technologies used"
        >
          <span className="text-dark-500">Powered by</span>
          {[
            { name: 'Next.js 15', color: 'text-dark-400' },
            { name: 'React 19', color: 'text-cyan-400' },
            { name: 'TypeScript', color: 'text-blue-400' },
            { name: 'Tailwind CSS v4', color: 'text-cyan-300' },
            { name: 'Framer Motion', color: 'text-pink-400' },
            { name: 'Three.js', color: 'text-orange-400' },
          ].map((tech, i) => (
            <motion.span
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.5 + i * 0.05 }}
              className={cn(
                'px-2.5 py-1 rounded-full glass-gold border border-gold-400/10 font-medium',
                tech.color
              )}
            >
              {tech.name}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </footer>
  )
}