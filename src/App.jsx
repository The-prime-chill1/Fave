import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AudioProvider } from './components/AudioManager.jsx'
import NavBar from './components/NavBar.jsx'

import HomeSection from './sections/HomeSection.jsx'
import GallerySection from './sections/GallerySection.jsx'
import LetterSection from './sections/LetterSection.jsx'
import SurpriseSection from './sections/SurpriseSection.jsx'

const SECTIONS = {
  home: HomeSection,
  gallery: GallerySection,
  letter: LetterSection,
  surprise: SurpriseSection,
}

const sectionVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

function Shell() {
  const [active, setActive] = useState('home')
  const CurrentSection = SECTIONS[active]

  return (
    <div className="app-shell">
      <NavBar active={active} onNavigate={setActive} />

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          variants={sectionVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="section-frame"
        >
          <CurrentSection onNavigate={setActive} />
        </motion.div>
      </AnimatePresence>
      
      <style>{`
        .app-shell {
          position: relative;
          min-height: 100dvh;
          width: 100%;
          background: var(--burgundy-950);
          overflow: hidden;
        }
        .section-frame {
          min-height: 100dvh;
          width: 100%;
        }
        
      `}</style>
    </div>
  )
}

export default function App() {
  return (
    <AudioProvider>
      <Shell />
    </AudioProvider>
  )
}
