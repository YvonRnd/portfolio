import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FiCode, FiLayout, FiPenTool, FiZap } from 'react-icons/fi'
import type { Item } from '@/types'
import { fadeUp, stagger } from '@/lib/motion'
import SectionHead from './SectionHead'
import styles from './Services.module.css'

const icons = [FiLayout, FiCode, FiPenTool, FiZap]

export default function Services() {
  const { t } = useTranslation()
  const items = t('services.items', { returnObjects: true }) as unknown as Item[]

  return (
    <section id="services" className="section">
      <motion.div
        className="container"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
      >
        <SectionHead
          eyebrow={t('services.eyebrow')}
          title={t('services.title')}
          subtitle={t('services.subtitle')}
        />
        <ul className={styles.grid}>
          {items.map((s, i) => {
            const Icon = icons[i % icons.length]
            return (
              <motion.li key={s.title} variants={fadeUp} className={styles.card}>
                <span className={styles.icon}>
                  <Icon />
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
              </motion.li>
            )
          })}
        </ul>
      </motion.div>
    </section>
  )
}
