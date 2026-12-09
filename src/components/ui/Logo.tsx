import { motion } from 'framer-motion'
import { useId } from 'react'

interface Props {
  size?: number
  animated?: boolean
}

/**
 * Monogramme « TY » : le T et le Y partagent la même ligne de base,
 * le point orange final est le curseur d'un éditeur de code.
 */
export function LogoMark({ size = 40, animated = true }: Props) {
  const id = useId()
  const draw = (delay: number) =>
    animated
      ? {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
        }
      : {}

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient
          id={id}
          x1="6"
          y1="6"
          x2="58"
          y2="58"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#ff5c35" />
          <stop offset="1" stopColor="#7c5cff" />
        </linearGradient>
      </defs>
      <motion.path
        d="M20 4 H44 A16 16 0 0 1 60 20 V44 A16 16 0 0 1 44 60 H20 A16 16 0 0 1 4 44 V20 A16 16 0 0 1 20 4 Z"
        stroke={`url(#${id})`}
        strokeWidth="3"
        {...draw(0)}
      />
      <motion.path
        d="M15 21 H32 M23.5 21 V45"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
        {...draw(0.35)}
      />
      <motion.path
        d="M35 21 L43.5 33 L52 21 M43.5 33 V45"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...draw(0.55)}
      />
      <motion.circle
        cx="52"
        cy="45"
        r="3"
        fill="#ff5c35"
        initial={animated ? { scale: 0 } : false}
        animate={animated ? { scale: [0, 1.4, 1], opacity: [1, 1, 1] } : undefined}
        transition={{ delay: 1.1, duration: 0.5 }}
      />
    </svg>
  )
}

export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.7rem' }}>
      <LogoMark size={size} />
      <span style={{ fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1 }}>
        Tantely <span className="accent-serif">Yvon</span>
      </span>
    </span>
  )
}
