import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import styles from './Gallery.module.css'

/**
 * A tap-to-expand photo gallery: a grid of thumbnails that opens into a
 * full-screen lightbox with prev/next, keyboard arrows, escape to close,
 * and swipe-friendly tap zones on mobile.
 */
export default function Gallery({ photos, columns = 4 }) {
  const [openIndex, setOpenIndex] = useState(null)
  const isOpen = openIndex !== null

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenIndex(null)
      if (e.key === 'ArrowRight') setOpenIndex((i) => (i + 1) % photos.length)
      if (e.key === 'ArrowLeft') setOpenIndex((i) => (i - 1 + photos.length) % photos.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, photos.length])

  return (
    <>
      <div className={styles.grid} style={{ '--cols': columns }}>
        {photos.map((src, i) => (
          <button
            key={src}
            type="button"
            className={styles.thumb}
            style={{ '--i': i }}
            onClick={() => setOpenIndex(i)}
            aria-label={`Open photo ${i + 1} of ${photos.length}`}
          >
            <img src={src} alt="" loading="lazy" />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={styles.lightbox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            role="dialog"
            aria-modal="true"
            onClick={() => setOpenIndex(null)}
          >
            <button
              type="button"
              className={styles.close}
              onClick={() => setOpenIndex(null)}
              aria-label="Close gallery"
            >
              ✕
            </button>

            <button
              type="button"
              className={`${styles.nav} ${styles.navPrev}`}
              onClick={(e) => {
                e.stopPropagation()
                setOpenIndex((i) => (i - 1 + photos.length) % photos.length)
              }}
              aria-label="Previous photo"
            >
              ‹
            </button>

            <motion.img
              key={photos[openIndex]}
              src={photos[openIndex]}
              alt=""
              className={styles.fullImage}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            />

            <button
              type="button"
              className={`${styles.nav} ${styles.navNext}`}
              onClick={(e) => {
                e.stopPropagation()
                setOpenIndex((i) => (i + 1) % photos.length)
              }}
              aria-label="Next photo"
            >
              ›
            </button>

            <div className={styles.counter}>
              {openIndex + 1} / {photos.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
