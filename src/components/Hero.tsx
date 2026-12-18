'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Code, Sparkles, ArrowRight, Mail, X } from 'lucide-react'
import { Github, Linkedin } from '@/components/BrandIcons'
import { useLoaderComplete } from './useLoaderComplete'
import { cn } from '@/lib/utils'
import * as THREE from 'three'

const ROLES = [
  'Full-Stack Developer',
  'Creative Technologist',
  'Motion & 3D Enthusiast',
  'Problem Solver',
]

function useTypewriter(reduce: boolean | null) {
  const [text, setText] = useState('')
  const stateRef = useRef({ roleIndex: 0, charIndex: 0, deleting: false })

  useEffect(() => {
    if (reduce) {
      setText(ROLES[0])
      return
    }

    let timer: ReturnType<typeof setTimeout>

    const tick = () => {
      const s = stateRef.current
      const current = ROLES[s.roleIndex]

      if (!s.deleting) {
        s.charIndex++
        setText(current.slice(0, s.charIndex))
        if (s.charIndex >= current.length) {
          s.deleting = true
          timer = setTimeout(tick, 800) // hold before deleting
          return
        }
        timer = setTimeout(tick, 90)
      } else {
        s.charIndex--
        setText(current.slice(0, s.charIndex))
        if (s.charIndex <= 0) {
          s.deleting = false
          s.roleIndex = (s.roleIndex + 1) % ROLES.length
          timer = setTimeout(tick, 250) // gap between roles
          return
        }
        timer = setTimeout(tick, 45)
      }
    }

    timer = setTimeout(tick, 400)
    return () => clearTimeout(timer)
  }, [reduce])

  return text
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number>(NaN)
  const loaderDone = useLoaderComplete()
  const reduce = useReducedMotion()
  const typedRole = useTypewriter(reduce)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, container.offsetWidth / container.offsetHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })

    renderer.setSize(container.offsetWidth, container.offsetHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    const particlesCount = 2000
    const positions = new Float32Array(particlesCount * 3)
    const colors = new Float32Array(particlesCount * 3)
    const sizes = new Float32Array(particlesCount)
    const velocities = new Float32Array(particlesCount * 3)

    for (let i = 0; i < particlesCount; i++) {
      const radius = 2 + Math.random() * 8
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = radius * Math.cos(phi)

      const colorChoice = Math.random()
      if (colorChoice < 0.4) {
        colors[i * 3] = 251 / 255
        colors[i * 3 + 1] = 191 / 255
        colors[i * 3 + 2] = 36 / 255
      } else if (colorChoice < 0.7) {
        colors[i * 3] = 245 / 255
        colors[i * 3 + 1] = 158 / 255
        colors[i * 3 + 2] = 11 / 255
      } else {
        colors[i * 3] = 217 / 255
        colors[i * 3 + 1] = 119 / 255
        colors[i * 3 + 2] = 6 / 255
      }

      sizes[i] = Math.random() * 2 + 0.5

      velocities[i * 3] = (Math.random() - 0.5) * 0.002
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.002
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.002
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))

    const material = new THREE.PointsMaterial({
      size: 1,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
    })

    const particles = new THREE.Points(geometry, material)
    scene.add(particles)

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
    scene.add(ambientLight)

    const pointLight = new THREE.PointLight(0xfbbf24, 1, 50)
    pointLight.position.set(5, 5, 5)
    scene.add(pointLight)

    camera.position.z = 15

    let mouseX = 0
    let mouseY = 0

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1
    }

    container.addEventListener('mousemove', handleMouseMove)

    const animate = () => {
      animationRef.current = requestAnimationFrame(animate)

      const positionsArray = geometry.attributes.position.array as Float32Array

      for (let i = 0; i < particlesCount; i++) {
        positionsArray[i * 3] += velocities[i * 3]
        positionsArray[i * 3 + 1] += velocities[i * 3 + 1]
        positionsArray[i * 3 + 2] += velocities[i * 3 + 2]

        const distance = Math.sqrt(
          positionsArray[i * 3] ** 2 +
          positionsArray[i * 3 + 1] ** 2 +
          positionsArray[i * 3 + 2] ** 2
        )

        if (distance > 10) {
          const theta = Math.random() * Math.PI * 2
          const phi = Math.acos(2 * Math.random() - 1)
          const radius = 2 + Math.random() * 3

          positionsArray[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
          positionsArray[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
          positionsArray[i * 3 + 1 + 1] = radius * Math.sin(phi) * Math.sin(theta)
          positionsArray[i * 3 + 2] = radius * Math.cos(phi)
        }
      }

      geometry.attributes.position.needsUpdate = true

      particles.rotation.y += 0.0002
      particles.rotation.x += 0.0001

      camera.position.x += (mouseX * 2 - camera.position.x) * 0.02
      camera.position.y += (mouseY * 2 - camera.position.y) * 0.02
      camera.lookAt(scene.position)

      renderer.render(scene, camera)
    }

    animate()

    const handleResize = () => {
      if (!container) return
      camera.aspect = container.offsetWidth / container.offsetHeight
      camera.updateProjectionMatrix()
      renderer.setSize(container.offsetWidth, container.offsetHeight)
    }

    container.addEventListener('resize', handleResize)

    return () => {
      container.removeEventListener('mousemove', handleMouseMove)
      container.removeEventListener('resize', handleResize)
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  const socialLinks = [
    { href: 'https://github.com', icon: Github, label: 'GitHub' },
    { href: 'https://linkedin.com', icon: Linkedin, label: 'LinkedIn' },
    { href: 'https://x.com', icon: X, label: 'X' },
    { href: 'mailto:hello@example.com', icon: Mail, label: 'Email' },
  ]

  // Loader-handoff offsets (seconds after loader completes), per the
  // recreate-website-motion master timeline.
  const d = {
    portrait: 1.55,
    badge: 1.75,
    heading: 1.9,
    typewriter: 2.1,
    paragraph: 2.15,
    ctas: 2.75,
    socials: 2.5,
    scrollHint: 3.1,
  }

  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 20, filter: 'blur(8px)' },
    animate: loaderDone
      ? { opacity: 1, y: 0, filter: 'blur(0px)' }
      : { opacity: 0, y: 20, filter: 'blur(8px)' },
    transition: {
      delay: loaderDone ? (reduce ? 0 : delay) : 0,
      duration: reduce ? 0 : 0.9,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  })

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div ref={containerRef} className="absolute inset-0 w-full h-full" aria-hidden="true" />

      <div className="absolute inset-0 bg-gradient-to-br from-dark-950 via-dark-900 to-dark-950" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(251,191,36,0.08)_0%,_transparent_70%)]" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 container-max section-padding px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* portrait: blur-to-sharpen on the master timeline, gentle float after.
              Placeholder frame until a real portrait asset is added. */}
          <motion.div
            initial={{ opacity: 0.1, filter: 'blur(22px)', y: 12 }}
            animate={
              loaderDone
                ? { opacity: 1, filter: 'blur(0px)', y: 0 }
                : { opacity: 0.1, filter: 'blur(22px)', y: 12 }
            }
            transition={{
              delay: loaderDone ? (reduce ? 0 : d.portrait) : 0,
              duration: reduce ? 0 : 1.2,
              ease: 'easeOut',
            }}
            className="mb-8 flex justify-center"
          >
            <motion.div
              animate={reduce ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden ring-2 ring-gold-400/40"
            >
              <div
                className="w-full h-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, rgba(251,191,36,0.15), rgba(245,158,11,0.05))' }}
                aria-hidden="true"
              >
                <Code className="w-12 h-12 text-gold-400/70" />
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            {...enter(d.badge)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-gold mb-8"
          >
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-gold-400"
            />
            <span className="text-sm font-medium text-gold-300">Full Stack Developer &amp; Creative Technologist</span>
          </motion.div>

          <motion.h1
            {...enter(d.heading)}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4 leading-[1.1]"
          >
            <span className="text-dark-50">Crafting Digital</span>
            <br />
            <span className="gradient-text">Experiences</span>
            <span className="text-dark-50 ml-2">{' '}with Code</span>
          </motion.h1>

          {/* typewriter role line */}
          <motion.p
            {...enter(d.typewriter)}
            className="text-lg md:text-2xl text-gold-300 font-mono h-8 mb-4"
            aria-label={ROLES[0]}
          >
            <span aria-hidden="true">{typedRole}</span>
            <span
              aria-hidden="true"
              className="inline-block w-[2px] h-[1em] align-middle ml-0.5 bg-gold-400"
              style={{ animation: reduce ? undefined : 'caret-blink 1s step-end infinite' }}
            />
          </motion.p>

          <motion.p
            {...enter(d.paragraph)}
            className="text-lg md:text-xl text-dark-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            I build performant, accessible, and delightful web applications.
            Specializing in React, Next.js, TypeScript, and creative animations that bring interfaces to life.
          </motion.p>

          <motion.div
            {...enter(d.ctas)}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#what-i-build"
              className="btn-primary group"
            >
              <span>View My Work</span>
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#contact"
              className="btn-secondary group"
            >
              <span>Get In Touch</span>
              <Mail className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </motion.div>

          <motion.div
            {...enter(d.socials)}
            className="flex items-center justify-center gap-8 text-dark-500"
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                initial={{ opacity: 0, y: 20 }}
                animate={
                  loaderDone
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 20 }
                }
                transition={{
                  delay: loaderDone ? (reduce ? 0 : d.socials + index * 0.12) : 0,
                  duration: reduce ? 0 : 0.5,
                }}
                whileHover={{ scale: 1.2, y: -4 }}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className={cn(
                  'w-12 h-12 rounded-xl glass-gold flex items-center justify-center',
                  'hover:bg-gold-400/10 hover:text-gold-400',
                  'transition-all duration-300'
                )}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={loaderDone ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: loaderDone ? (reduce ? 0 : d.scrollHint) : 0, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-dark-500"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-6 h-10 border-2 border-gold-400/30 rounded-full flex justify-center pt-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1.5 h-1.5 bg-gold-400 rounded-full"
          />
        </motion.div>
        <span className="text-xs font-medium tracking-wider uppercase">Scroll to Explore</span>
      </motion.div>
    </section>
  )
}
