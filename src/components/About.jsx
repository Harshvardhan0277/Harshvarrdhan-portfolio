import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { about } from '../data/content'

export default function About() {
  return (
    <section id="about" className="container-px mx-auto max-w-6xl py-24 sm:py-32">
      <SectionHeading
        eyebrow={about.eyebrow}
        heading={about.heading}
        description="A quick narrative — not a copy-paste of the resume."
      />

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        {/* Narrative */}
        <div className="flex flex-col gap-5">
          {about.paragraphs.map((para, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: 'easeOut' }}
              className="text-base sm:text-lg leading-relaxed text-ink-secondary"
            >
              {para}
            </motion.p>
          ))}
        </div>

        {/* Highlights / quick facts panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="card h-fit p-1"
        >
          <div className="border-b border-base-border px-4 py-3 font-mono text-xs uppercase tracking-widest text-ink-muted">
            profile.json
          </div>
          <dl className="flex flex-col divide-y divide-base-border">
            {about.highlights.map((item) => (
              <div key={item.label} className="px-4 py-4">
                <dt className="font-mono text-[11px] uppercase tracking-widest text-accent">
                  {item.label}
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{item.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  )
}
