import { motion } from 'framer-motion'

/**
 * Consistent "eyebrow + heading + description" block used at the top
 * of every major section.
 */
export default function SectionHeading({ eyebrow, heading, description, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`flex flex-col gap-3 ${alignment}`}
    >
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-heading text-balance">{heading}</h2>
      {description && (
        <p className="max-w-2xl text-base text-ink-secondary leading-relaxed">{description}</p>
      )}
    </motion.div>
  )
}
