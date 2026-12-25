'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Award,
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle,
  ExternalLink,
  Star,
  Code2,
  Globe,
  Shield,
  Database,
  Cloud,
  GraduationCap,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const certificates = [
  {
    id: 1,
    title: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    date: '2024',
    credentialId: 'AWS-SAA-01234567',
    verifyUrl: 'https://aws.amazon.com/verification',
    category: 'Cloud',
    icon: Cloud,
    color: 'from-orange-400 to-orange-500',
    skills: ['Architecture Design', 'Cost Optimization', 'Security', 'Migration Strategies', 'High Availability'],
    description: 'Validates expertise in designing distributed systems on AWS. Covers architecture best practices, cost optimization, security implementation, and migration strategies for enterprise workloads.',
  },
  {
    id: 2,
    title: 'Google Cloud Professional Cloud Architect',
    issuer: 'Google Cloud',
    date: '2024',
    credentialId: 'GCP-PCA-98765432',
    verifyUrl: 'https://cloud.google.com/certification',
    category: 'Cloud',
    icon: Globe,
    color: 'from-blue-400 to-blue-500',
    skills: ['GCP Architecture', 'Data Engineering', 'ML Operations', 'Security & Compliance', 'Solution Design'],
    description: 'Demonstrates ability to design, develop, and manage robust, secure, scalable, and dynamic solutions on Google Cloud Platform.',
  },
  {
    id: 3,
    title: 'Certified Kubernetes Administrator (CKA)',
    issuer: 'Cloud Native Computing Foundation',
    date: '2023',
    credentialId: 'CNCF-CKA-55667788',
    verifyUrl: 'https://www.cncf.io/certification/cka/',
    category: 'DevOps',
    icon: Database,
    color: 'from-cyan-400 to-cyan-500',
    skills: ['Cluster Architecture', 'Workloads & Scheduling', 'Services & Networking', 'Storage', 'Troubleshooting'],
    description: 'Validates skills required to perform the responsibilities of Kubernetes administrators. Covers cluster operations, application lifecycle management, and troubleshooting.',
  },
  {
    id: 4,
    title: 'Microsoft Certified: Azure Solutions Architect Expert',
    issuer: 'Microsoft',
    date: '2023',
    credentialId: 'MSFT-AZ-305-11223344',
    verifyUrl: 'https://learn.microsoft.com/credentials/certifications/azure-solutions-architect-expert/',
    category: 'Cloud',
    icon: Shield,
    color: 'from-blue-500 to-blue-600',
    skills: ['Identity & Governance', 'Data Storage Solutions', 'Business Continuity', 'Infrastructure', 'Monitoring'],
    description: 'Expert-level certification for designing solutions that run on Azure. Covers governance, security, storage, and infrastructure design.',
  },
  {
    id: 5,
    title: 'Terraform Associate (003)',
    issuer: 'HashiCorp',
    date: '2024',
    credentialId: 'HASHI-TF-99887766',
    verifyUrl: 'https://www.hashicorp.com/certification/terraform-associate',
    category: 'DevOps',
    icon: Code2,
    color: 'from-violet-400 to-violet-500',
    skills: ['Infrastructure as Code', 'State Management', 'Modules', 'Workspaces', 'Provider Ecosystem'],
    description: 'Validates understanding of infrastructure as code concepts using Terraform. Covers core workflow, state management, and module development.',
  },
  {
    id: 6,
    title: 'Certified Ethical Hacker (CEH v12)',
    issuer: 'EC-Council',
    date: '2023',
    credentialId: 'ECC-CEH-44556677',
    verifyUrl: 'https://www.eccouncil.org/programs/certified-ethical-hacker-ceh/',
    category: 'Security',
    icon: Shield,
    color: 'from-red-400 to-red-500',
    skills: ['Reconnaissance', 'Scanning', 'Enumeration', 'Vulnerability Analysis', 'System Hacking', 'Malware Threats'],
    description: 'Validates knowledge of assessing security posture by identifying vulnerabilities. Covers latest tools, techniques, and methodologies used by attackers.',
  },
  {
    id: 7,
    title: 'MongoDB Certified Developer Associate',
    issuer: 'MongoDB',
    date: '2023',
    credentialId: 'MDB-DEV-77889900',
    verifyUrl: 'https://www.mongodb.com/certification',
    category: 'Database',
    icon: Database,
    color: 'from-emerald-400 to-emerald-500',
    skills: ['Data Modeling', 'CRUD Operations', 'Aggregation', 'Indexing', 'Performance Tuning', 'Sharding'],
    description: 'Validates proficiency in developing applications using MongoDB. Covers schema design, query optimization, and scaling strategies.',
  },
  {
    id: 8,
    title: 'React Advanced Patterns Workshop',
    issuer: 'Kent C. Dodds',
    date: '2024',
    credentialId: 'KCD-REACT-112233',
    verifyUrl: 'https://kentcdodds.com/workshops',
    category: 'Frontend',
    icon: Code2,
    color: 'from-cyan-400 to-blue-500',
    skills: ['Compound Components', 'State Machines', 'Render Props', 'Hooks', 'Performance', 'Testing'],
    description: 'Advanced React patterns for building flexible, reusable component APIs. Covers compound components, state machines, and performance optimization.',
  },
  {
    id: 9,
    title: 'System Design Mastery',
    issuer: 'ByteByteGo',
    date: '2024',
    credentialId: 'BBG-SYS-556677',
    verifyUrl: 'https://bytebytego.com/',
    category: 'Architecture',
    icon: GraduationCap,
    color: 'from-amber-400 to-amber-500',
    skills: ['Distributed Systems', 'Scalability Patterns', 'Database Design', 'Caching', 'Message Queues', 'API Design'],
    description: 'Comprehensive system design training covering distributed systems fundamentals, scalability patterns, and real-world architecture case studies.',
  },
]

const categoryColors: Record<string, string> = {
  Cloud: 'from-blue-400 to-blue-500',
  DevOps: 'from-cyan-400 to-cyan-500',
  Security: 'from-red-400 to-red-500',
  Database: 'from-emerald-400 to-emerald-500',
  Frontend: 'from-violet-400 to-violet-500',
  Architecture: 'from-amber-400 to-amber-500',
}

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Cloud: Cloud,
  DevOps: Database,
  Security: Shield,
  Database: Database,
  Frontend: Code2,
  Architecture: GraduationCap,
}

export function Certificates() {
  const [selectedCert, setSelectedCert] = useState<typeof certificates[0] | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [filter, setFilter] = useState<'all' | string>('all')

  const categories = ['all', ...new Set(certificates.map(c => c.category))]

  const filteredCerts = filter === 'all'
    ? certificates
    : certificates.filter(c => c.category === filter)

  const goToNext = useCallback(() => {
    setCurrentIndex(prev => (prev + 1) % filteredCerts.length)
  }, [filteredCerts.length])

  const goToPrev = useCallback(() => {
    setCurrentIndex(prev => (prev - 1 + filteredCerts.length) % filteredCerts.length)
  }, [filteredCerts.length])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') goToNext()
    if (e.key === 'ArrowLeft') goToPrev()
    if (e.key === 'Escape') setSelectedCert(null)
  }

  return (
    <section id="certificates" className="relative py-24 md:py-32 lg:py-40">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-gold text-gold-300 text-sm font-medium mb-6">
            Certifications & Achievements
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Recognized <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-lg md:text-xl text-dark-400 leading-relaxed">
            Continuous learning validated by industry leaders. Each certification represents
            deep technical knowledge and practical application in real-world scenarios.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
          role="tablist"
          aria-label="Certificate categories"
        >
          {categories.map((cat, i) => (
            <motion.button
              key={cat}
              onClick={() => { setFilter(cat); setCurrentIndex(0); }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400',
                filter === cat
                  ? 'bg-gradient-to-r text-dark-950 shadow-lg shadow-gold-400/25'
                  : 'glass-gold text-dark-300 hover:text-gold-400 hover:border-gold-400/50 border border-gold-400/10'
              )}
              style={filter === cat ? { background: categoryColors[cat] || 'linear-gradient(135deg, #fbbf24, #f59e0b)' } : undefined}
              role="tab"
              aria-selected={filter === cat}
              aria-controls={`cert-panel-${cat}`}
            >
              {cat === 'all' ? 'All' : cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="glass-gold border border-gold-400/10 rounded-xl p-6 text-center">
            <div className="text-3xl md:text-4xl font-bold text-gold-400 font-mono tabular-nums">
              {certificates.length}
            </div>
            <div className="text-sm text-dark-400 mt-1">Total Certifications</div>
          </div>
          <div className="glass-gold border border-gold-400/10 rounded-xl p-6 text-center">
            <div className="text-3xl md:text-4xl font-bold text-gold-400 font-mono tabular-nums">
              {new Set(certificates.map(c => c.category)).size}
            </div>
            <div className="text-sm text-dark-400 mt-1">Categories</div>
          </div>
          <div className="glass-gold border border-gold-400/10 rounded-xl p-6 text-center">
            <div className="text-3xl md:text-4xl font-bold text-gold-400 font-mono tabular-nums">
              {new Set(certificates.map(c => c.issuer)).size}
            </div>
            <div className="text-sm text-dark-400 mt-1">Issuing Authorities</div>
          </div>
          <div className="glass-gold border border-gold-400/10 rounded-xl p-6 text-center">
            <div className="text-3xl md:text-4xl font-bold text-gold-400 font-mono tabular-nums">
              2023-2024
            </div>
            <div className="text-sm text-dark-400 mt-1">Most Recent</div>
          </div>
        </motion.div>

        {/* Certificate Grid */}
        <div
          id={`cert-panel-${filter}`}
          role="tabpanel"
          aria-label={`${filter} certifications`}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
        >
          {filteredCerts.map((cert, index) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              onClick={() => { setSelectedCert(cert); setCurrentIndex(filteredCerts.indexOf(cert)); }}
              className={cn(
                'group relative rounded-2xl glass-gold overflow-hidden cursor-pointer',
                'bg-gradient-to-br from-dark-800/50 to-dark-900/50',
                'border border-gold-400/10',
                'hover-lift'
              )}
              tabIndex={0}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedCert(cert); setCurrentIndex(filteredCerts.indexOf(cert)); }}}
              role="button"
              aria-label={`View ${cert.title} certification details`}
            >
              <div
                className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: cert.color }}
              />

              <div className="relative z-10 p-6">
                <div className="flex items-start justify-between mb-4">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: cert.color }}
                  >
                    {(() => {
                      const Icon = cert.icon
                      return <Icon className="w-6 h-6 text-dark-950" />
                    })()}
                  </motion.div>

                  <span className="px-2 py-1 text-xs font-medium rounded-full glass-gold text-gold-400 border border-gold-400/20">
                    {cert.category}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-dark-50 mb-2 group-hover:text-gold-400 transition-colors line-clamp-2">
                  {cert.title}
                </h3>
                <p className="text-sm text-dark-400 mb-4">
                  {cert.issuer} · {cert.date}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {cert.skills.slice(0, 3).map((skill, i) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 text-xs rounded-full glass-gold text-dark-400 border border-gold-400/10"
                    >
                      {skill}
                    </span>
                  ))}
                  {cert.skills.length > 3 && (
                    <span className="px-2 py-0.5 text-xs rounded-full glass-gold text-gold-400 border border-gold-400/20">
                      +{cert.skills.length - 3} more
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gold-400/10">
                  <span className="text-xs text-dark-500 font-mono">
                    ID: {cert.credentialId.slice(-8)}
                  </span>
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="p-2 rounded-lg glass-gold text-gold-400 hover:bg-gold-400/10 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </motion.div>
                </div>
              </div>

              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.06 }}
                className="absolute bottom-0 left-0 h-1 w-full origin-left"
                style={{ background: cert.color }}
              />
            </motion.article>
          ))}
        </div>

        {/* Carousel for detail view - shown when cert is selected but not in modal */}
        {false && filteredCerts.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-12"
          >
            {/* Carousel would go here for non-modal view */}
          </motion.div>
        )}

        {/* Certificate Detail Modal */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onKeyDown={handleKeyDown}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-950/95 backdrop-blur-sm"
              onClick={() => setSelectedCert(null)}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3 }}
                className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-gold border border-gold-400/20 rounded-2xl"
                onClick={e => e.stopPropagation()}
              >
                {/* Header */}
                <div className="relative p-6 border-b border-gold-400/10">
                  <div className="absolute top-0 right-0 p-2">
                    <motion.button
                      onClick={() => setSelectedCert(null)}
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 rounded-lg glass-gold hover:bg-gold-400/10 transition-colors text-gold-400"
                      aria-label="Close modal"
                    >
                      <X className="w-5 h-5" />
                    </motion.button>
                  </div>

                  <div className="flex items-start gap-4">
                    <motion.div
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                      className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                      style={{ background: selectedCert.color }}
                    >
                      <selectedCert.icon className="w-8 h-8 text-dark-950" />
                    </motion.div>

                    <div className="flex-1 min-w-0">
                      <span className="px-3 py-1 text-xs font-medium rounded-full glass-gold text-gold-400 border border-gold-400/20 mb-2 inline-block">
                        {selectedCert.category}
                      </span>
                      <h2 id="cert-modal-title" className="text-2xl font-bold text-dark-50 mb-1">
                        {selectedCert.title}
                      </h2>
                      <p className="text-dark-400">
                        Issued by <span className="text-gold-400 font-medium">{selectedCert.issuer}</span> · {selectedCert.date}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-6">
                  {/* Description */}
                  <div>
                    <h3 className="text-lg font-semibold text-dark-50 mb-3 flex items-center gap-2">
                      <Award className="w-5 h-5 text-gold-400" />
                      About This Certification
                    </h3>
                    <p className="text-dark-300 leading-relaxed">
                      {selectedCert.description}
                    </p>
                  </div>

                  {/* Skills */}
                  <div>
                    <h3 className="text-lg font-semibold text-dark-50 mb-3 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-gold-400" />
                      Validated Skills
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedCert.skills.map((skill, i) => (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.2, delay: i * 0.03 }}
                          className="px-3 py-1.5 rounded-lg glass-gold text-dark-300 border border-gold-400/10 text-sm"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Credential Info */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gold-400/10">
                    <div className="p-4 rounded-xl glass-gold">
                      <div className="text-xs font-medium text-dark-500 uppercase tracking-wider mb-1">Credential ID</div>
                      <div className="text-sm font-mono text-gold-400 break-all">{selectedCert.credentialId}</div>
                    </div>
                    <div className="p-4 rounded-xl glass-gold">
                      <div className="text-xs font-medium text-dark-500 uppercase tracking-wider mb-1">Verification</div>
                      <a
                        href={selectedCert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-gold-400 hover:text-gold-300 flex items-center gap-1 font-mono"
                      >
                        Verify Credential
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="flex items-center justify-between pt-4 border-t border-gold-400/10">
                    <motion.button
                      onClick={goToPrev}
                      disabled={filteredCerts.length <= 1}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 rounded-lg glass-gold text-gold-400 hover:bg-gold-400/10 transition-colors flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Previous
                    </motion.button>

                    <div className="flex items-center gap-2 text-sm text-dark-400">
                      <span>{currentIndex + 1}</span>
                      <span className="text-dark-600">/</span>
                      <span>{filteredCerts.length}</span>
                    </div>

                    <motion.button
                      onClick={goToNext}
                      disabled={filteredCerts.length <= 1}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 rounded-lg glass-gold text-gold-400 hover:bg-gold-400/10 transition-colors flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}