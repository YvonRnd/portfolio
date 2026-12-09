import { stack } from '@/data/profile'
import styles from './Marquee.module.css'

export default function Marquee() {
  const items = [...stack, ...stack]
  return (
    <div className={styles.marquee} aria-hidden="true">
      <div className={styles.track}>
        {items.map((s, i) => (
          <span key={i} className={styles.item}>
            {s}
            <i />
          </span>
        ))}
      </div>
    </div>
  )
}
