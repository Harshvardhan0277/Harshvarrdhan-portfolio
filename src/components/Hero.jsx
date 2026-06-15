import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiArrowDown, FiMail, FiLinkedin, FiGithub, FiDownload } from 'react-icons/fi'
import { profile, heroStats } from '../data/content'

// Simple typewriter-style role rotator
function RoleRotator() {
  const roles = profile.roles
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[index]
    let timeout

    if (!deleting) {
      if (subIndex < current.length) {
        timeout = setTimeout(() => setSubIndex((prev) => prev + 1), 55)
      } else {
        timeout = setTimeout(() => setDeleting(true), 1600)
      }
    } else if (subIndex > 0) {
      timeout = setTimeout(() => setSubIndex((prev) => prev - 1), 30)
    } else {
      setDeleting(false)
      setIndex((prev) => (prev + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [subIndex, deleting, index, roles])

  return (
    <span className="text-accent">
      {roles[index].substring(0, subIndex)}
      <span className="animate-blink">|</span>
    </span>
  )
}

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      {/* Ambient scan-line, subtle */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.04]">
        <div className="absolute left-0 right-0 h-32 bg-gradient-to-b from-transparent via-accent to-transparent animate-scan-line" />
      </div>

      <div className="container-px mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        {/* Left: brand statement */}
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="pill w-fit"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-soft rounded-full bg-signal-green opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-green" />
            </span>
            Open to Software Engineer / Full-Stack / Java roles
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
          >
            {profile.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="font-mono text-lg sm:text-xl text-ink-secondary"
          >
            <span>{'>'} </span>
            <RoleRotator />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
            className="max-w-xl text-base sm:text-lg leading-relaxed text-ink-secondary text-balance"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <button
              onClick={() => scrollTo('projects')}
              className="rounded-md bg-accent px-5 py-3 font-mono text-sm font-medium text-base transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              View Work
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="rounded-md border border-base-border bg-base-surface px-5 py-3 font-mono text-sm font-medium text-ink-primary transition-colors hover:border-accent/50 hover:text-accent"
            >
              Get In Touch
            </button>
            <a
              href={profile.resumeFile}
              download
              className="flex items-center gap-2 rounded-md border border-base-border px-5 py-3 font-mono text-sm font-medium text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent"
            >
              <FiDownload size={15} />
              Resume
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
            className="flex items-center gap-4 pt-2 text-ink-muted"
          >
            <a href={`mailto:${profile.email}`} aria-label="Email" className="link-underline">
              <FiMail size={18} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="link-underline"
            >
              <FiLinkedin size={18} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="link-underline"
            >
              <FiGithub size={18} />
            </a>
          </motion.div>
        </div>

        {/* Right: system status readout — signature element */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
          className="card relative overflow-hidden"
        >
          <div className="flex items-center justify-between border-b border-base-border px-4 py-3">
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              status.log
            </span>
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-base-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-base-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent/60" />
            </div>
          </div>

          <div className="flex flex-col divide-y divide-base-border">
            {heroStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                className="flex items-center justify-between px-4 py-4"
              >
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                    {stat.label}
                  </span>
                  <span className="text-xs text-ink-secondary">{stat.detail}</span>
                </div>
                <div className="font-mono text-lg font-semibold text-ink-primary">
                  {stat.value}
                  <span className="text-sm text-accent">{stat.suffix}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="border-t border-base-border px-4 py-3 font-mono text-[11px] text-ink-muted">
            <span className="text-signal-green">●</span> last updated:{' '}
            <span className="text-ink-secondary">June 2026</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.button
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-muted transition-colors hover:text-accent sm:flex"
        aria-label="Scroll to About section"
      >
        <span className="font-mono text-[11px] uppercase tracking-widest">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FiArrowDown size={16} />
        </motion.span>
      </motion.button>
    </section>
  )
}
