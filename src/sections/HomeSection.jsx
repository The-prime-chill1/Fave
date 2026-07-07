import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Lightfall from '../reactbits/Lightfall.jsx'
import TypingText from '../components/TypingText.jsx'
import { useAudio } from '../components/AudioManager.jsx'
import { heroImage, lines } from '../data.js'
import styles from './HomeSection.module.css'

export default function HomeSection({ onNavigate }) {
  const { track } = useAudio()
  const [greetDone, setGreetDone] = useState(false)

  useEffect(() => {
    track('ambient')
  }, [track])

  return (
    <section className={styles.hero}>
      <div className={styles.bg} style={{ backgroundImage: `url(${heroImage})` }} />
      <div className={styles.scrim} />
      <div className={styles.canvasLayer}>
        <Lightfall
          colors={['#e7b7c1', '#cfa15c', '#c98a94']}
          backgroundColor="#3a0d1e"
          speed={0.55}
          streakCount={6}
          streakWidth={1.1}
          streakLength={1.3}
          glow={1.1}
          density={0.5}
          twinkle={0.8}
          zoom={3.4}
          backgroundGlow={0.5}
          opacity={0.6}
          mouseInteraction
          mouseStrength={0.4}
          mouseRadius={0.7}
          mixBlendMode="screen"
        />
      </div>

      <div className={styles.content}>
        <motion.p
          className={styles.eyebrow}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {lines.flowersOpening}
        </motion.p>

        <TypingText
          as="h1"
          className={styles.greeting}
          text="Hey Favor..."
          speed={80}
          startDelay={1100}
          onDone={() => setGreetDone(true)}
        />

        <motion.p
          className={`${styles.subtitle} script-accent`}
          initial={{ opacity: 0 }}
          animate={{ opacity: greetDone ? 1 : 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {lines.everyFlower}
        </motion.p>

        <motion.button
          type="button"
          className={styles.cta}
          onClick={() => onNavigate('gallery')}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: greetDone ? 1 : 0, y: greetDone ? 0 : 14 }}
          transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          See our story <span aria-hidden="true">→</span>
        </motion.button>
      </div>
    </section>
  )
}
