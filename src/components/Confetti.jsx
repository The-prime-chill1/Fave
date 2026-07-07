import { useMemo } from 'react'
import styles from './Confetti.module.css'

const PALETTE = ['#c98a94', '#e7b7c1', '#cfa15c', '#f4d9df', '#f7ecdf']
const SHAPES = ['●', '❤', '✦', '▮']

/**
 * A one-shot burst of confetti + falling hearts. Mount it, let it play,
 * unmount when done (parent controls duration via CSS var --life on each piece).
 */
export default function Confetti({ count = 60 }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.8,
        duration: 2.6 + Math.random() * 2.2,
        rotate: Math.random() * 360,
        drift: (Math.random() - 0.5) * 160,
        color: PALETTE[i % PALETTE.length],
        shape: SHAPES[i % SHAPES.length],
        size: 10 + Math.random() * 14,
      })),
    [count]
  )

  return (
    <div className={styles.field} aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className={styles.piece}
          style={{
            left: `${p.left}%`,
            color: p.color,
            fontSize: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            '--drift': `${p.drift}px`,
            '--rot': `${p.rotate}deg`,
          }}
        >
          {p.shape}
        </span>
      ))}
    </div>
  )
}
