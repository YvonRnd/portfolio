import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi'
import Magnetic from '@/components/ui/Magnetic'
import { profile } from '@/data/profile'
import { ease, fadeUp, maskReveal, stagger } from '@/lib/motion'
import styles from './Hero.module.css'

type Tok = { t: string; c?: 'k' | 's' | 'f' }

const code: Tok[][] = [
  [{ t: 'const ', c: 'k' }, { t: 'tantely', c: 'f' }, { t: ' = {' }],
  [{ t: '  role: ' }, { t: "'dev + design'", c: 's' }, { t: ',' }],
  [
    { t: '  stack: [' },
    { t: "'React'", c: 's' },
    { t: ', ' },
    { t: "'TypeScript'", c: 's' },
    { t: ', ' },
    { t: "'Figma'", c: 's' },
    { t: '],' },
  ],
  [
    { t: '  langues: [' },
    { t: "'fr'", c: 's' },
    { t: ', ' },
    { t: "'en'", c: 's' },
    { t: '],' },
  ],
  [{ t: '  disponible: ' }, { t: 'true', c: 'k' }, { t: ',' }],
  [{ t: '}' }],
]

function MaskLine({ children }: { children: React.ReactNode }) {
  return (
    <span className={styles.mask}>
      <motion.span variants={maskReveal} className={styles.maskInner}>
        {children}
      </motion.span>
    </span>
  )
}

export default function Hero() {
  const { t } = useTranslation()
  const wa = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(t('hero.whatsapp_msg'))}`

  return (
    <section id="top" className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <motion.div
          className={styles.content}
          variants={stagger}
          initial="hidden"
          animate="show"
        >
          <motion.span variants={fadeUp} className={styles.badge}>
            <span className={styles.pulse} />
            {t('hero.badge')}
          </motion.span>

          <motion.p variants={fadeUp} className="eyebrow">
            {t('hero.eyebrow')}
          </motion.p>

          <h1 className={`display ${styles.title}`}>
            <MaskLine>{t('hero.title_line1')}</MaskLine>
            <MaskLine>{t('hero.title_line2')}</MaskLine>
            <MaskLine>
              <span className={`accent-serif ${styles.shine}`}>
                {t('hero.title_accent')}
              </span>
            </MaskLine>
          </h1>

          <motion.p variants={fadeUp} className={styles.subtitle}>
            {t('hero.subtitle')}
          </motion.p>

          <motion.div variants={fadeUp} className={styles.ctas}>
            <Magnetic>
              <a href={wa} target="_blank" rel="noreferrer" className={styles.primary}>
                {t('hero.cta_primary')} <FiArrowUpRight />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#work" className={styles.secondary}>
                {t('hero.cta_secondary')}
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, y: 40, rotate: 3 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1, delay: 0.7, ease }}
          aria-hidden="true"
        >
          <div className={styles.orbit} />
          <motion.div
            className={styles.card}
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className={styles.cardBar}>
              <i />
              <i />
              <i />
              <span>portfolio.ts</span>
            </div>
            <pre className={styles.code}>
              {code.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.3 + i * 0.18, duration: 0.4 }}
                >
                  {line.map((tok, j) => (
                    <span key={j} className={tok.c ? styles[tok.c] : undefined}>
                      {tok.t}
                    </span>
                  ))}
                </motion.div>
              ))}
              <span className={styles.caret} />
            </pre>
          </motion.div>
          <motion.div
            className={styles.chip}
            animate={{ y: [0, 10, 0], rotate: [-4, 2, -4] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
           Idee → App
          </motion.div>
        </motion.div>
      </div>

      <a href="#services" className={styles.scroll} aria-label={t('hero.scroll')}>
        <FiArrowDown />
      </a>
    </section>
  )
}
