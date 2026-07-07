import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { useAudio } from '../components/AudioManager.jsx'
import { loveLetter, lines } from '../data.js'
import styles from './LetterSection.module.css'

/**
 * Paragraph-by-paragraph typewriter. A full-letter, 80ms-per-character
 * reveal would take upward of two minutes here, so each paragraph types
 * in at a brisker pace and paragraphs advance in sequence — same typewriter
 * feeling, a pace a reader will actually sit through. A skip control is
 * offered for accessibility and repeat visits.
 */
function useTypewriterParagraphs(paragraphs, { speed = 22, active }) {
  const [visibleCount, setVisibleCount] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [complete, setComplete] = useState(false)

  useEffect(() => {
    if (!active) return
    if (visibleCount >= paragraphs.length) {
      setComplete(true)
      return
    }
    const para = paragraphs[visibleCount]
    let i = 0
    const id = setInterval(() => {
      i += 1
      setCurrentText(para.slice(0, i))
      if (i >= para.length) {
        clearInterval(id)
        setTimeout(() => {
          setVisibleCount((c) => c + 1)
          setCurrentText('')
        }, 260)
      }
    }, speed)
    return () => clearInterval(id)
  }, [active, visibleCount, paragraphs, speed])

  const skip = () => {
    setVisibleCount(paragraphs.length)
    setComplete(true)
  }

  return { visibleCount, currentText, complete, skip }
}

export default function LetterSection({ onNavigate }) {
  const { track } = useAudio()
  const [started, setStarted] = useState(false)
  const paragraphs = useMemo(() => loveLetter.split('\n\n'), [])
  const { visibleCount, currentText, complete, skip } = useTypewriterParagraphs(paragraphs, {
    speed: 22,
    active: started,
  })

  useEffect(() => {
    track('ambient')
    const t = setTimeout(() => setStarted(true), 600)
    return () => clearTimeout(t)
  }, [track])

  return (
    <section className={styles.page}>
      <div className={styles.ambientGlow} aria-hidden="true" />
      <div className={styles.candleGlow} aria-hidden="true" />

      <motion.h2
        className={styles.title}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1 }}
      >
        My Fave, my everything <span aria-hidden="true">💌</span>
      </motion.h2>

      <motion.div
        className={styles.paperWrap}
        initial={{ opacity: 0, rotateX: 12, y: 40 }}
        animate={{ opacity: 1, rotateX: 0, y: 0 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      >
        <div className={styles.paper}>
          {paragraphs.slice(0, visibleCount).map((p, i) => (
            <p key={i} className={styles.paragraph}>
              {p}
            </p>
          ))}
          {!complete && started && (
            <p className={styles.paragraph}>
              {currentText}
              <span className={styles.cursor} aria-hidden="true">|</span>
            </p>
          )}
        </div>

        {!complete && (
          <button type="button" className={styles.skip} onClick={skip}>
            Skip ahead
          </button>
        )}
      </motion.div>

      <motion.p
        className={`${styles.favoriteThought} script-accent`}
        initial={{ opacity: 0 }}
        animate={{ opacity: complete ? 1 : 0 }}
        transition={{ duration: 1.6 }}
      >
        {lines.favoriteThought}
      </motion.p>

      <motion.button
        type="button"
        className={styles.cta}
        onClick={() => onNavigate('surprise')}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: complete ? 1 : 0, y: complete ? 0 : 12 }}
        transition={{ delay: 0.4, duration: 0.9 }}
      >
        I&rsquo;m ready for the surprise <span aria-hidden="true">→</span>
      </motion.button>

      {/* words-cant-explain line already appears verbatim inside the letter body above */}
      <span className="sr-only">{lines.wordsCantExplain}</span>
    </section>
  )
}
