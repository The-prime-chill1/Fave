import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useAudio } from './AudioManager.jsx'
import styles from './NavBar.module.css'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'letter', label: 'Love Letter' },
  { id: 'surprise', label: 'Surprise' },
]

export default function NavBar({ active, onNavigate }) {
  const { muted, toggleMuted, available } = useAudio()
  const [menuOpen, setMenuOpen] = useState(false)
  const barRef = useRef(null)

  const go = (id) => {
    onNavigate(id)
    setMenuOpen(false)
  }

  // Close the mobile menu on escape, or on any click/tap outside the bar.
  useEffect(() => {
    if (!menuOpen) return

    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const onClickOutside = (e) => {
      if (barRef.current && !barRef.current.contains(e.target)) setMenuOpen(false)
    }

    window.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClickOutside)
    document.addEventListener('touchstart', onClickOutside)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClickOutside)
      document.removeEventListener('touchstart', onClickOutside)
    }
  }, [menuOpen])

  return (
    <header className={styles.bar} ref={barRef}>
      <button type="button" className={styles.brand} onClick={() => go('home')} aria-label="Go to Home">
        <span className={styles.brandMark}>❤</span>
        <span className={styles.brandName}>Fave</span>
      </button>

      <nav className={styles.links} aria-label="Main">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`${styles.link} ${active === item.id ? styles.linkActive : ''}`}
            onClick={() => go(item.id)}
            aria-current={active === item.id ? 'page' : undefined}
          >
            {item.label}
            {active === item.id && (
              <motion.span layoutId="nav-underline" className={styles.underline} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} />
            )}
          </button>
        ))}
      </nav>

      <div className={styles.controls}>
        {available && (
          <button
            type="button"
            className={styles.soundBtn}
            onClick={toggleMuted}
            aria-pressed={!muted}
            aria-label={muted ? 'Turn music on' : 'Turn music off'}
          >
            {muted ? '🔇' : '🔊'}
          </button>
        )}

        <button
          type="button"
          className={styles.menuBtn}
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
        >
          <span className={`${styles.burgerLine} ${menuOpen ? styles.burgerOpen1 : ''}`} />
          <span className={`${styles.burgerLine} ${menuOpen ? styles.burgerOpen2 : ''}`} />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className={styles.mobileMenu}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            aria-label="Mobile"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`${styles.mobileLink} ${active === item.id ? styles.mobileLinkActive : ''}`}
                onClick={() => go(item.id)}
              >
                {item.label}
              </button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
