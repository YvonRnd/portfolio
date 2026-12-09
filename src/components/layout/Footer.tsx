import { useTranslation } from 'react-i18next'
import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6'
import { FiArrowUp, FiMail } from 'react-icons/fi'
import Logo from '@/components/ui/Logo'
import { profile } from '@/data/profile'
import styles from './Footer.module.css'

const YEAR = new Date().getFullYear()

const nav = [
  { id: 'services', key: 'nav.services' },
  { id: 'work', key: 'nav.work' },
  { id: 'about', key: 'nav.about' },
  { id: 'contact', key: 'nav.contact' },
]

export default function Footer() {
  const { t } = useTranslation()
  const socials = [
    {
      label: 'WhatsApp',
      href: `https://wa.me/${profile.whatsappNumber}`,
      icon: <FaWhatsapp />,
    },
    { label: 'Email', href: `mailto:${profile.email}`, icon: <FiMail /> },
    { label: 'LinkedIn', href: profile.linkedin, icon: <FaLinkedinIn /> },
    { label: 'GitHub', href: profile.github, icon: <FaGithub /> },
  ]

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <Logo size={46} />
          <p>{t('footer.tagline')}</p>
          <ul className={styles.socials}>
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.label === 'Email' ? undefined : '_blank'}
                  rel="noreferrer"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>{t('footer.navigate')}</h4>
          <ul className={styles.links}>
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`}>{t(n.key)}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>{t('footer.connect')}</h4>
          <ul className={styles.links}>
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <a
                href={`https://wa.me/${profile.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
              >
                {profile.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer">
                github.com/{profile.githubHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.giant} aria-hidden="true">
        TANTELY YVON
      </div>

      <div className={`container ${styles.bottom}`}>
        <span>
          © {YEAR} {profile.first} {profile.last} — {t('footer.rights')}
        </span>
        <span className={styles.built}>{t('footer.built')}</span>
        <button
          type="button"
          className={styles.top}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          {t('footer.top')} <FiArrowUp />
        </button>
      </div>
    </footer>
  )
}
