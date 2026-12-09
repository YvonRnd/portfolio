import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FiMenu, FiX } from 'react-icons/fi'
import Logo from '@/components/ui/Logo'
import { useTheme } from '@/hooks/useTheme'
import styles from './Header.module.css'

const links = [
  { id: 'services', key: 'nav.services' },
  { id: 'work', key: 'nav.work' },
  { id: 'about', key: 'nav.about' },
  { id: 'contact', key: 'nav.contact' },
]

export default function Header() {
  const { t, i18n } = useTranslation()
  const { theme, toggle } = useTheme()
  const [open, setOpen] = useState(false)
  const current = i18n.language.startsWith('fr') ? 'fr' : 'en'
  const next = current === 'fr' ? 'en' : 'fr'

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.logo} aria-label="Tantely Yvon">
          <Logo size={38} />
        </a>

        <nav aria-label="Main" className={styles.desktopNav}>
          <ul className={styles.nav}>
            {links.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`}>{t(l.key)}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.pill}
            onClick={() => void i18n.changeLanguage(next)}
            aria-label={t('lang.switch')}
          >
            {next.toUpperCase()}
          </button>
          <button
            type="button"
            className={styles.pill}
            onClick={toggle}
            aria-label={t('theme.toggle')}
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <button
            type="button"
            className={`${styles.pill} ${styles.burger}`}
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={t('nav.menu')}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className={styles.mobile}>
          <ul>
            {links.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} onClick={() => setOpen(false)}>
                  {t(l.key)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
