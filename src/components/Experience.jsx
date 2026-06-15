import { motion } from 'framer-motion'
import { FiMapPin } from 'react-icons/fi'
import SectionHeading from './SectionHeading'
import { experience } from '../data/content'

export default function Experience() {
  return (
    <section id="experience" className="container-px mx-auto max-w-6xl py-24 sm:py-32">
      <SectionHeading
        eyebrow="Experience"
        heading="A track record of shipping, not just attending."
        description="Reverse-chronological — each role builds on the last, from international research to production systems serving real users."
      />

      <div className="relative mt-14">
        {/* Vertical timeline line */}
        <div className="absolute left-[19px] top-2 bottom-2 hidden w-px bg-base-border sm:block" />

        <div className="flex flex-col gap-8">
          {experience.map((role, i) => (
            <motion.article
              key={role.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: 'easeOut' }}
              className="relative sm:pl-14"
            >
              {/* Timeline node */}
              <div className="absolute left-0 top-1.5 hidden h-10 w-10 items-center justify-center rounded-full border border-base-border bg-base-surface sm:flex">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    role.current ? 'bg-signal-green animate-pulse-soft' : 'bg-accent/60'
                  }`}
                />
              </div>

              <div className="card p-5 sm:p-6 transition-colors hover:border-accent/30">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-semibold text-ink-primary sm:text-xl">
                        {role.role}
                      </h3>
                      {role.current && (
                        <span className="rounded-full border border-signal-green/30 bg-signal-green/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-signal-green">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-medium text-accent">{role.company}</p>
                  </div>
                  <div className="flex flex-col items-start gap-1 font-mono text-xs text-ink-muted sm:items-end">
                    <span>{role.period}</span>
                    <span className="flex items-center gap-1">
                      <FiMapPin size={12} />
                      {role.location}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{role.summary}</p>

                <ul className="mt-4 flex flex-col gap-2">
                  {role.achievements.map((point, idx) => (
                    <li key={idx} className="flex gap-3 text-sm leading-relaxed text-ink-secondary">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {role.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-base-border bg-base px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
