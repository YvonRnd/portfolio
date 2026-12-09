import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6'
import { FiArrowUpRight, FiMail } from 'react-icons/fi'
import { profile } from '@/data/profile'
import { fadeUp, stagger } from '@/lib/motion'
import styles from './Contact.module.css'

export default function Contact() {
  const { t } = useTranslation()
  const wa = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(t('hero.whatsapp_msg'))}`

  const cards = [
    {
      key: 'whatsapp',
      icon: <FaWhatsapp />,
      label: t('contact.whatsapp'),
      value: profile.whatsappDisplay,
      href: wa,
      color: '#25d366',
    },
    {
      key: 'email',
      icon: <FiMail />,
      label: t('contact.email'),
      value: profile.email,
      href: `mailto:${profile.email}`,
      color: 'var(--accent)',
    },
    {
      key: 'linkedin',
      icon: <FaLinkedinIn />,
      label: t('contact.linkedin'),
      value: profile.linkedinName,
      href: profile.linkedin,
      color: '#0a8fdc',
    },
    {
      key: 'github',
      icon: <FaGithub />,
      label: t('contact.github'),
      value: `@${profile.githubHandle}`,
      href: profile.github,
      color: 'var(--accent-2)',
    },
  ]

  return (
    <section id="contact" className="section">
      <motion.div
        className={`container ${styles.content}`}
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
      >
        <motion.p variants={fadeUp} className="eyebrow">
          {t('contact.eyebrow')}
        </motion.p>
        <motion.h2 variants={fadeUp} className={`display ${styles.title}`}>
          {t('contact.title')} <span className="accent-serif">→</span>
        </motion.h2>
        <motion.p variants={fadeUp} className={styles.text}>
          {t('contact.text')}
        </motion.p>
        <motion.span variants={fadeUp} className={styles.avail}>
          <i /> {t('contact.availability')}
        </motion.span>

        <ul className={styles.grid}>
          {cards.map((c) => (
            <motion.li key={c.key} variants={fadeUp}>
              <a
                href={c.href}
                target={c.key === 'email' ? undefined : '_blank'}
                rel="noreferrer"
                className={styles.card}
                style={{ '--c': c.color } as React.CSSProperties}
              >
                <span className={styles.icon}>{c.icon}</span>
                <span className={styles.meta}>
                  <small>{c.label}</small>
                  <strong>{c.value}</strong>
                </span>
                <FiArrowUpRight className={styles.arrow} />
              </a>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
