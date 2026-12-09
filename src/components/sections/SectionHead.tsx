import { motion } from 'framer-motion'
import { fadeUp } from '@/lib/motion'

interface Props {
  eyebrow: string
  title: string
  subtitle?: string
}

export default function SectionHead({ eyebrow, title, subtitle }: Props) {
  return (
    <div style={{ marginBottom: 'clamp(2rem, 5vw, 3.5rem)' }}>
      <motion.p variants={fadeUp} className="eyebrow">
        {eyebrow}
      </motion.p>
      <motion.h2
        variants={fadeUp}
        className="display"
        style={{
          fontSize: 'clamp(2rem, 5vw, 4rem)',
          margin: '0.6rem 0 0.8rem',
          maxWidth: '20ch',
        }}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeUp}
          style={{ color: 'var(--muted)', maxWidth: '52ch', margin: 0 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
