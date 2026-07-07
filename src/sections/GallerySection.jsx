import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import VideoPlayer from '../components/VideoPlayer.jsx'
import Gallery from '../components/Gallery.jsx'
import { useAudio } from '../components/AudioManager.jsx'
import { bentoMemories, heroine, lines, memories, montageVideos, originStory } from '../data.js'
import styles from './GallerySection.module.css'

function Icon({ name, filled, className }) {
  return (
    <span
      className={`material-symbols-outlined ${className || ''}`}
      style={filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
    >
      {name}
    </span>
  )
}

function BentoCard({ memory, index }) {
  const sizeClass = {
    large: styles.cardLarge,
    side: styles.cardSide,
    small: styles.cardSmall,
    wide: styles.cardWide,
  }[memory.size]

  const reveal = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 1.1, ease: [0.23, 1, 0.32, 1], delay: index * 0.12 },
  }

  if (memory.size === 'large') {
    return (
      <motion.div className={`${styles.card} ${sizeClass} ${styles.photoCard}`} {...reveal}>
        <div className={styles.photoBg} style={{ backgroundImage: `url(${memory.image})` }} />
        <div className={styles.photoScrim} />
        <div className={styles.photoContent}>
          <div className={styles.dateRow}>
            <Icon name="calendar_today" className={styles.dateIcon} />
            <span className={styles.dateLabel}>{memory.date}</span>
          </div>
          <h3 className={styles.cardTitle}>{memory.title}</h3>
          <p className={styles.cardBody}>{memory.body}</p>
        </div>
      </motion.div>
    )
  }

  if (memory.size === 'side') {
    return (
      <motion.div className={`${styles.card} ${sizeClass}`} {...reveal}>
        <div className={styles.waxSeal}>
          <Icon name={memory.icon} filled className={styles.waxIcon} />
        </div>
        <div className={styles.sideContent}>
          <span className={styles.archiveLabel}>{memory.archive}</span>
          <h3 className={styles.sideTitle}>{memory.title}</h3>
          <p className={styles.sideBody}>&ldquo;{memory.body}&rdquo;</p>
        </div>
      </motion.div>
    )
  }

  if (memory.size === 'small') {
    return (
      <motion.div className={`${styles.card} ${sizeClass} ${styles.photoCard}`} {...reveal}>
        <div className={styles.photoBg} style={{ backgroundImage: `url(${memory.image})` }} />
        <div className={styles.photoScrimSoft} />
        <div className={styles.smallLabel}>{memory.title}</div>
      </motion.div>
    )
  }

  return (
    <motion.div className={`${styles.card} ${sizeClass} ${styles.wideCard}`} {...reveal}>
      <div className={styles.wideText}>
        <h3 className={styles.wideTitle}>{memory.title}</h3>
        <p className={styles.wideBody}>{memory.body}</p>
      </div>
      <div className={styles.avatarWrap}>
        <img src={memory.avatar} alt="" className={styles.avatar} />
      </div>
    </motion.div>
  )
}

function Slideshow() {
  const photos = memories.map((m) => m.src)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % photos.length), 3200)
    return () => clearInterval(id)
  }, [photos.length])

  return (
    <div className={styles.slideshow}>
      <AnimatePresence mode="popLayout">
        <motion.img
          key={photos[index]}
          src={photos[index]}
          alt=""
          className={styles.slide}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </AnimatePresence>
      <div className={styles.overlayText}>
        <p className="script-accent">{lines.everyFlower} 🌸</p>
      </div>
      <div className={styles.dots}>
        {photos.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`${styles.dot} ${i === index ? styles.dotActive : ''}`}
            onClick={() => setIndex(i)}
            aria-label={`Go to photo ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default function GallerySection({ onNavigate }) {
  const { track } = useAudio()
  const [videoIndex, setVideoIndex] = useState(0)
  const sectionRef = useRef(null)

  useEffect(() => {
    track('ambient')
  }, [track])

  return (
    <section className={styles.page} ref={sectionRef}>
      <div className={styles.glow} aria-hidden="true" />

      <header className={styles.header}>
        <span className={styles.sinceTag}>{originStory}</span>
        <h1 className={styles.headline}>
          {heroine.full} <span className={styles.dash}>—</span>
          <br className={styles.mobileBreak} />
          <span className={`${styles.headlineScript} script-accent`}>{heroine.meaning}</span>
        </h1>
        <p className={styles.quote}>&ldquo;{lines.cherished}&rdquo;</p>
      </header>

      <div className={styles.grid}>
        {bentoMemories.map((m, i) => (
          <BentoCard key={m.id} memory={m} index={i} />
        ))}
      </div>

      <p className={styles.sectionLabel}>moments, in motion</p>
      <Slideshow />

      <div className={styles.videoBlock}>
        <VideoPlayer
          src={montageVideos[videoIndex]}
          label={`Video ${videoIndex + 1} of ${montageVideos.length}`}
          onNext={() => setVideoIndex((i) => (i + 1) % montageVideos.length)}
          onPrev={() => setVideoIndex((i) => (i - 1 + montageVideos.length) % montageVideos.length)}
        />
      </div>

      <p className={styles.sectionLabel}>every photo</p>
      <Gallery photos={memories.map((m) => m.src)} columns={4} />

      <button
        type="button"
        className="mystery-btn"
        onClick={() => onNavigate && onNavigate('letter')}
        aria-label="Open a secret letter"
      >
        A secret, just for you →
      </button>

      <style>{`
        .mystery-btn {
          position: fixed;
          left: 50%;
          bottom: 34px;
          transform: translateX(-50%);
          z-index: 60;
          padding: 14px 20px;
          border-radius: 14px;
          border: none;
          background: linear-gradient(90deg,#cfa15c,#c98a94);
          color: #2b0a12;
          font-weight: 600;
          box-shadow: 0 10px 28px rgba(0,0,0,0.36);
          cursor: pointer;
          display: inline-block;
          max-width: calc(100% - 48px);
          white-space: nowrap;
        }
        @media (max-width:520px){
          .mystery-btn{ left:50%; bottom:20px; transform:translateX(-50%); padding:10px 14px; font-size:14px }
        }
      `}</style>
    </section>
  )
}
