import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { LogoMark } from '@/components/ui/Logo'
import { stack } from '@/data/profile'
import { fadeUp, stagger } from '@/lib/motion'
import type { Item } from '@/types'
import SectionHead from './SectionHead'
import styles from './About.module.css'

export default function About() {
  const { t } = useTranslation()
  const strengths = t('about.strengths', { returnObjects: true }) as unknown as Item[]

  return (
    <section id="about" className="section">
      <motion.div
        className="container"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
      >
        <SectionHead eyebrow={t('about.eyebrow')} title={t('about.title')} />

        <div className={styles.top}>
          <motion.p variants={fadeUp} className={styles.intro}>
            {t('about.intro')}
          </motion.p>

          {/* Remplace ce bloc par ta photo : <img src="/ta-photo.jpg" alt="Tantely Yvon" /> */}
          <motion.div variants={fadeUp} className={styles.photo}>
            <div className={styles.ring} />
            <LogoMark size={110} animated={false} />
            <img
              src="/profile.jpg"
              alt="Tantely Yvon - Développeur et Designer"
              className={styles.profilePhoto}
            />
          </motion.div>
        </div>

        <motion.h3 variants={fadeUp} className={styles.sub}>
          {t('about.strengths_title')}
        </motion.h3>
        <ul className={styles.strengths}>
          {strengths.map((s, i) => (
            <motion.li key={s.title} variants={fadeUp} className={styles.strength}>
              <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </motion.li>
          ))}
        </ul>

        <motion.h3 variants={fadeUp} className={styles.sub}>
          {t('about.toolbox')}
        </motion.h3>
        <motion.ul variants={fadeUp} className={styles.tools}>
          {stack.map((s, i) => (
            <motion.li
              key={s}
              variants={fadeUp}
              custom={i}
            >
              {s}
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  )
}
