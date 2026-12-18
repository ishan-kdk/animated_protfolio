'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sun, Moon, Monitor } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'
import { useLoaderComplete } from './useLoaderComplete'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'Home', href: '#hero' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'What I Build', href: '#what-i-build' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const loaderDone = useLoaderComplete()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)

      // Determine active section based on scroll position
      const sections = navItems.map(item => item.href.slice(1))
      const scrollPosition = window.scrollY + 100

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Initial check

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (href: string) => {
    const element = document.getElementById(href.slice(1))
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <>
      {/* Desktop Navigation */}
      <motion.nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-dark-950/80 backdrop-blur-xl border-b border-gold-400/10 py-3'
            : 'bg-transparent py-5'
        )}
        initial={{ y: -100 }}
        animate={{ y: loaderDone ? 0 : -100 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="container-max section-padding">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.a
              href="#hero"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: loaderDone ? 1 : 0 }}
              transition={{ delay: loaderDone ? 0.75 : 0, duration: 0.5 }}
              className="flex items-center gap-2 text-xl font-bold text-dark-50"
              aria-label="Go to homepage"
            >
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }}
              >
                <span className="text-dark-950 font-mono text-sm">⚡</span>
              </motion.div>
              <span>DevPortfolio</span>
            </motion.a>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.label}
                  onClick={(e) => { e.preventDefault(); scrollToSection(item.href); }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: -10 }}
                  animate={loaderDone ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, delay: loaderDone ? 0.75 + index * 0.06 : 0 }}
                  className={cn(
                    'relative py-2 text-sm font-medium transition-colors duration-200',
                    'hover:text-gold-400',
                    activeSection === item.href.slice(1)
                      ? 'text-gold-400'
                      : 'text-dark-400'
                  )}
                >
                  {item.label}
                  <AnimatePresence>
                    {activeSection === item.href.slice(1) && (
                      <motion.div
                        key="underline"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        exit={{ scaleX: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                        style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }}
                      />
                    )}
                  </AnimatePresence>
                </motion.a>
              ))}
            </div>

            {/* Right Side Actions */}
            <motion.div
              className="flex items-center gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: loaderDone ? 1 : 0 }}
              transition={{ delay: loaderDone ? 1.0 : 0, duration: 0.5 }}
            >
              <ThemeToggle />
              <motion.a
                href="#contact"
                onClick={(e) => { e.preventDefault(); scrollToSection('#contact'); }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-dark-950 transition-all duration-200 hover-lift"
                style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }}
              >
                Get In Touch
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </motion.a>

              {/* Mobile Menu Button */}
              <motion.button
                className="md:hidden p-2 rounded-lg glass-gold border border-gold-400/10 text-dark-400 hover:text-gold-400 hover:bg-gold-400/10 transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMobileMenuOpen}
                whileTap={{ scale: 0.9 }}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-dark-950/95 backdrop-blur-xl md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-dark-900 border-l border-gold-400/10 p-8 flex flex-col"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-12">
                <motion.a
                  href="#hero"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-xl font-bold text-dark-50"
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }}>
                    <span className="text-dark-950 font-mono text-sm">⚡</span>
                  </div>
                  <span>DevPortfolio</span>
                </motion.a>
                <motion.button
                  onClick={() => setIsMobileMenuOpen(false)}
                  whileTap={{ scale: 0.9, rotate: 90 }}
                  className="p-2 rounded-lg glass-gold text-dark-400 hover:text-gold-400"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>

              <nav className="flex-1" aria-label="Mobile navigation">
                <ul className="space-y-1" role="list">
                  {navItems.map((item, index) => (
                    <motion.li
                      key={item.label}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                    >
                      <button
                        onClick={() => { scrollToSection(item.href); }}
                        className={cn(
                          'w-full text-left px-4 py-3 rounded-xl text-lg font-medium transition-all duration-200',
                          'text-dark-400 hover:text-gold-400 hover:bg-gold-400/5',
                          activeSection === item.href.slice(1) && 'text-gold-400 bg-gold-400/10'
                        )}
                      >
                        {item.label}
                      </button>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="border-t border-gold-400/10 pt-6 space-y-4">
                <ThemeToggle />

                <motion.a
                  href="#contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-6 py-4 rounded-xl font-medium text-dark-950 text-center transition-all duration-200 hover-lift"
                  style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }}
                >
                  Get In Touch
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    {' '}→
                  </motion.span>
                </motion.a>

                <div className="flex items-center justify-center gap-4 pt-4">
                  {[
                    { icon: '🐙', href: 'https://github.com/username', label: 'GitHub' },
                    { icon: '💼', href: 'https://linkedin.com/in/username', label: 'LinkedIn' },
                    { icon: '🐦', href: 'https://twitter.com/username', label: 'Twitter' },
                    { icon: '✉️', href: 'mailto:hello@example.com', label: 'Email' },
                  ].map((social, i) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
                      whileHover={{ scale: 1.2 }}
                      className="w-10 h-10 rounded-xl flex items-center justify-center glass-gold border border-gold-400/10 text-2xl hover:bg-gold-400/10 transition-all"
                      aria-label={social.label}
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-0.5 z-50 pointer-events-none"
        style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }}
        animate={{ scaleX: isScrolled ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
    </>
  )
}