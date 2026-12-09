import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FaGithub } from 'react-icons/fa6'
import { FiArrowUpRight } from 'react-icons/fi'
import Magnetic from '@/components/ui/Magnetic'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import type { Lang } from '@/i18n'
import { fadeUp, stagger } from '@/lib/motion'
import SectionHead from './SectionHead'
import styles from './Work.module.css'

function spotlight(e: React.MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export default function Work() {
  const { t, i18n } = useTranslation()
  const lang: Lang = i18n.language.startsWith('fr') ? 'fr' : 'en'
  const wa = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(t('hero.whatsapp_msg'))}`

  return (
    <section id="work" className="section">
      <motion.div
        className="container"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
      >
        <SectionHead
          eyebrow={t('work.eyebrow')}
          title={t('work.title')}
          subtitle={t('work.subtitle')}
        />

        <ul className={styles.grid}>
          {projects.map((p, i) => (
            <motion.li
              key={p.slug}
              variants={fadeUp}
              className={styles.card}
              onMouseMove={spotlight}
            >
              <a href={p.href} target="_blank" rel="noreferrer" className={styles.link}>
                <div className={styles.top}>
                  <span className={styles.index}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={styles.status}>
                    <i />
                    {p.status === 'github'
                      ? t('work.status_github')
                      : t('work.status_local')}
                  </span>
                </div>
                <h3 className={styles.title}>{p.title[lang]}</h3>
                <p className={styles.summary}>{p.summary[lang]}</p>
                <ul className={styles.tags}>
                  {p.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <span className={styles.view}>
                  <FaGithub /> {t('work.view')} <FiArrowUpRight />
                </span>
              </a>
            </motion.li>
          ))}
        </ul>

        <motion.div variants={fadeUp} className={styles.next} onMouseMove={spotlight}>
          <div>
            <p className="eyebrow">{t('work.next_kicker')}</p>
            <h3 className={styles.nextTitle}>
              <span className="accent-serif">{t('work.next_title')}</span>
            </h3>
            <p className={styles.nextText}>{t('work.next_text')}</p>
          </div>
          <Magnetic>
            <a href={wa} target="_blank" rel="noreferrer" className={styles.nextCta}>
              {t('work.next_cta')} <FiArrowUpRight />
            </a>
          </Magnetic>
        </motion.div>

        <motion.p variants={fadeUp} style={{ marginTop: '1.5rem' }}>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className={styles.all}
          >
            <FaGithub /> {t('work.all_github')} · @{profile.githubHandle}
          </a>
        </motion.p>
      </motion.div>
    </section>
  )
}
