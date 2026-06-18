import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiMapPin, FiCopy, FiCheck } from 'react-icons/fi'
import SectionHeading from './SectionHeading'
import { profile } from '../data/content'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API unavailable — fail silently, link still works
    }
  }

  const contactMethods = [
    {
      icon: FiMail,
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      action: { icon: copied ? FiCheck : FiCopy, onClick: handleCopyEmail, label: copied ? 'Copied' : 'Copy' },
    },
    {
      icon: FiPhone,
      label: 'Phone',
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s+/g, '')}`,
    },
    {
      icon: FiLinkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/harshvarrdhan-s-a4256928a/',
      href: profile.linkedin,
      external: true,
    },
    {
      icon: FiGithub,
      label: 'GitHub',
      value: 'View my repositories',
      href: profile.github,
      external: true,
    },
  ]

  return (
    <section id="contact" className="container-px mx-auto max-w-6xl py-24 sm:py-32">
      <SectionHeading
        eyebrow="Contact"
        heading="Let's talk about your team's next hire."
        description="Open to Software Engineer, Full-Stack Developer, and Java Developer roles — and happy to walk through any of the projects above in more depth."
        align="center"
      />

      <div className="mx-auto mt-12 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="card overflow-hidden"
        >
          <div className="flex items-center justify-between border-b border-base-border px-5 py-3">
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              contact.json
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
              <FiMapPin size={12} />
              {profile.location}
            </span>
          </div>

          <div className="grid sm:grid-cols-2">
            {contactMethods.map((method, i) => {
              const Icon = method.icon
              return (
                <a
                  key={method.label}
                  href={method.href}
                  target={method.external ? '_blank' : undefined}
                  rel={method.external ? 'noreferrer' : undefined}
                  className={`group flex items-center gap-4 border-b border-base-border p-5 transition-colors hover:bg-base-elevated sm:border-r ${
                    i % 2 === 1 ? 'sm:border-r-0' : ''
                  } ${i >= contactMethods.length - 2 ? 'sm:border-b-0' : ''}`}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-base-border text-accent transition-colors group-hover:border-accent/40">
                    <Icon size={16} />
                  </span>
                  <div className="flex flex-1 flex-col overflow-hidden">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                      {method.label}
                    </span>
                    <span className="truncate text-sm text-ink-primary">{method.value}</span>
                  </div>
                  {method.action && (
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        method.action.onClick()
                      }}
                      aria-label={method.action.label}
                      className="rounded-md p-2 text-ink-muted transition-colors hover:text-accent"
                    >
                      <method.action.icon size={15} />
                    </button>
                  )}
                </a>
              )
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          className="mt-6 text-center"
        >
          <a
            href={`mailto:${profile.email}?subject=Opportunity%20for%20Harshvardhan`}
            className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-mono text-sm font-medium text-base transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <FiMail size={15} />
            Send me an email
          </a>
        </motion.div>
      </div>
    </section>
  )
}
