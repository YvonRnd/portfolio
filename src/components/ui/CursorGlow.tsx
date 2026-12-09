import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import styles from './CursorGlow.module.css'

export default function CursorGlow() {
  const x = useMotionValue(-300)
  const y = useMotionValue(-300)
  const glowX = useSpring(x, { stiffness: 50, damping: 20 })
  const glowY = useSpring(y, { stiffness: 50, damping: 20 })
  const ringX = useSpring(x, { stiffness: 220, damping: 24 })
  const ringY = useSpring(y, { stiffness: 220, damping: 24 })
  const [hover, setHover] = useState(false)

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const target = e.target as HTMLElement | null
      setHover(!!target?.closest('a, button, [data-hover]'))
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [x, y])

  return (
    <div className={styles.wrap} aria-hidden="true">
      <motion.div className={styles.glow} style={{ x: glowX, y: glowY }} />
      <motion.div
        className={styles.ring}
        style={{ x: ringX, y: ringY }}
        animate={{ scale: hover ? 1.9 : 1, opacity: hover ? 0.9 : 0.6 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      />
      <motion.div className={styles.dot} style={{ x, y }} />
    </div>
  )
}
