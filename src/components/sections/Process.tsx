import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { fadeUp, stagger } from '@/lib/motion'
import type { Item } from '@/types'
import SectionHead from './SectionHead'
import styles from './Process.module.css'

export default function Process() {
  const { t } = useTranslation()
  const steps = t('process.steps', { returnObjects: true }) as unknown as Item[]

  return (
    <section id="process" className="section">
      <motion.div
        className="container"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
      >
        <SectionHead
          eyebrow={t('process.eyebrow')}
          title={t('process.title')}
          subtitle={t('process.subtitle')}
        />
        <ol className={styles.list}>
          {steps.map((s, i) => (
            <motion.li key={s.title} variants={fadeUp} className={styles.step}>
              <span className={styles.dot}>{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </motion.li>
          ))}
        </ol>
      </motion.div>
    </section>
  )
}
