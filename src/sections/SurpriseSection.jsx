import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AmbientScene from '../components/AmbientScene.jsx'
import Lightfall from '../reactbits/Lightfall.jsx'
import TypingText from '../components/TypingText.jsx'
import Confetti from '../components/Confetti.jsx'
import Gallery from '../components/Gallery.jsx'
import GlassIcons from '../reactbits/GlassIcons.jsx'
import { useAudio } from '../components/AudioManager.jsx'
import {
  celebrationPhotos,
  celebrationVideo,
  creator,
  creatorWhatsApp,
  heroine,
  herAnswer,
  lines,
  noEscalation,
} from '../data.js'
import VideoPlayer from '../components/VideoPlayer.jsx'
import styles from './SurpriseSection.module.css'

function openWhatsAppNotice() {
  const url = `https://wa.me/${creatorWhatsApp}?text=${encodeURIComponent(herAnswer)}`
  const win = window.open(url, '_blank', 'noopener,noreferrer')
  return { url, opened: !!win }
}

function QuestionStage({ onAnswered }) {
  const { track } = useAudio()
  const [greetDone, setGreetDone] = useState(false)
  const [noStage, setNoStage] = useState(0)
  const [celebrating, setCelebrating] = useState(false)
  const [waUrl, setWaUrl] = useState(null)
  const answerTimerRef = useRef(null)

  useEffect(() => {
    track(celebrating ? 'swell' : 'ambient')
  }, [track, celebrating])

  // Clear the pending "reveal celebration" timer if this stage unmounts
  // before it fires (e.g. she navigates away right after tapping yes).
  useEffect(() => {
    return () => {
      if (answerTimerRef.current) clearTimeout(answerTimerRef.current)
    }
  }, [])

  const converted = noStage >= noEscalation.length

  const handleYes = () => {
    setCelebrating(true)
    track('swell')
    const { url } = openWhatsAppNotice()
    setWaUrl(url)
    answerTimerRef.current = setTimeout(() => onAnswered(), 4000)
  }

  const handleNo = () => {
    if (converted) {
      handleYes()
      return
    }
    setNoStage((s) => s + 1)
  }

  const currentNoMessage = noStage > 0 ? noEscalation[Math.min(noStage - 1, noEscalation.length - 1)] : null
  const noLabel = converted ? 'YES 💖' : 'NO 😢'

  return (
    <section className={styles.page}>
      <div className={styles.lightBase}>
        <Lightfall
          colors={['#c98a94', '#e7b7c1', '#cfa15c']}
          backgroundColor="#501530"
          speed={0.4}
          streakCount={5}
          streakLength={1.4}
          glow={1}
          density={0.4}
          twinkle={0.7}
          zoom={3.6}
          backgroundGlow={0.6}
          opacity={0.45}
          mouseInteraction={false}
          mixBlendMode="screen"
        />
      </div>
      <AmbientScene variant="petals-fall" density="normal" className={styles.petalLayer} />
      <AmbientScene variant="hearts" density="low" className={styles.heartLayer} />

      <div className={styles.content}>
        <TypingText
          as="p"
          className={`${styles.greet} script-accent`}
          text="My Fave..."
          speed={80}
          startDelay={400}
          onDone={() => setGreetDone(true)}
        />

        <motion.h1
          className={styles.question}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: greetDone ? 1 : 0, y: greetDone ? 0 : 16 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          Will you be my girlfriend?
        </motion.h1>

        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: greetDone ? 1 : 0 }}
          transition={{ delay: 0.3, duration: 1.2 }}
        >
          {lines.wordsCantExplain}... so I&rsquo;m asking
        </motion.p>

        <motion.div
          className={styles.buttons}
          initial={{ opacity: 0 }}
          animate={{ opacity: greetDone ? 1 : 0 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          <button type="button" className={styles.yesBtn} onClick={handleYes}>
            YES 💖
          </button>
          <button
            type="button"
            className={`${styles.noBtn} ${converted ? styles.noBtnConverted : ''}`}
            onClick={handleNo}
          >
            {noLabel}
          </button>
        </motion.div>

        <AnimatePresence mode="wait">
          {currentNoMessage && !celebrating && (
            <motion.p
              key={noStage}
              className={styles.noMessage}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5 }}
            >
              {currentNoMessage.text}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {celebrating && (
        <div className={styles.celebrateOverlay}>
          <Confetti count={70} />
          <motion.div
            className={styles.popup}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p>She really loves me! 🥹❤️</p>
            {waUrl && (
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.waLink}>
                Tap to tell Chill on WhatsApp 💬
              </a>
            )}
          </motion.div>
        </div>
      )}
    </section>
  )
}

function CelebrationStage({ onNavigate }) {
  const { track } = useAudio()
  const [burst, setBurst] = useState(0)
  const rafRef = useRef(null)
  const herParagraphs = useMemo(() => herAnswer.split('\n\n'), [])

  const relive = [
    { icon: <span>🌸</span>, color: 'pink', label: 'Home', onClick: () => onNavigate('home') },
    { icon: <span>📸</span>, color: 'rose', label: 'Gallery', onClick: () => onNavigate('gallery') },
    { icon: <span>💌</span>, color: 'gold', label: 'The letter', onClick: () => onNavigate('letter') },
  ]

  useEffect(() => {
    track('joyful')
  }, [track])

  useEffect(() => {
    const start = performance.now()
    const duration = 2200
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      setBurst(t)
      if (t < 1) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  return (
    <section className={styles.celebPage}>
      <AmbientScene variant="burst" burstProgress={burst} className={styles.burstLayer} />
      <Confetti count={90} />

      <div className={styles.celebContent}>
        <motion.h1
          className={styles.headline}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          She said YES! <span aria-hidden="true" className={styles.ring}>💍</span>
        </motion.h1>

        <motion.p
          className={`${styles.line} script-accent`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          {heroine.favor}, my {heroine.fave}, my {heroine.full} — you&rsquo;re mine now ❤️
        </motion.p>

        <motion.p
          className={styles.line}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 1 }}
        >
          {lines.cherished} — {creator}
        </motion.p>

        <motion.p
          className={`${styles.line} ${styles.gold}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 1 }}
        >
          {lines.favoriteThought}, forever
        </motion.p>

        <motion.div
          className={styles.herLetterWrap}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className={styles.herLetterLabel}>Her Answer</p>
          <div className={styles.herPaper}>
            {herParagraphs.map((p, i) => (
              <motion.p
                key={i}
                className={styles.herParagraph}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.7, delay: i * 0.15 }}
              >
                {p}
              </motion.p>
            ))}
          </div>
        </motion.div>

        <motion.div
          className={styles.galleryBlock}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.1, duration: 1.2 }}
        >
          <p className={styles.galleryLabel}>the gallery</p>
          <Gallery photos={celebrationPhotos} columns={4} />
        </motion.div>

        <motion.div
          className={styles.videoBlock}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4, duration: 1.2 }}
        >
          <VideoPlayer src={celebrationVideo} label="Our moment" />
        </motion.div>

        <motion.p
          className={styles.final}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.8, duration: 1.4 }}
        >
          Flowers... I think about you all day. Every day. Forever. 🌸
        </motion.p>

        <motion.div
          className={styles.relive}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.2, duration: 1 }}
        >
          <p className={styles.reliveLabel}>relive it, whenever you want</p>
          <GlassIcons items={relive} />
        </motion.div>
      </div>
    </section>
  )
}

export default function SurpriseSection({ onNavigate }) {
  const [answered, setAnswered] = useState(false)

  return (
    <AnimatePresence mode="wait">
      {!answered ? (
        <motion.div key="question" exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
          <QuestionStage onAnswered={() => setAnswered(true)} />
        </motion.div>
      ) : (
        <motion.div key="celebration" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          <CelebrationStage onNavigate={onNavigate} />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
