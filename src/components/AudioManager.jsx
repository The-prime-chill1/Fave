import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { audio as audioSources } from '../data.js'

const AudioCtx = createContext(null)

/**
 * Wraps the app and owns a single <audio> element for ambient/score music.
 * - track(name): swap the background score ('ambient' | 'swell' | 'joyful')
 * - duck(active): lower volume while a video plays elsewhere on the page
 * - muted / toggleMuted: global mute, respected by every page
 *
 * Missing audio files fail silently — the UI still works, it just plays no sound.
 * Drop real mp3s into public/assets/audio/ to hear it (see README).
 */
export function AudioProvider({ children }) {
  const audioElRef = useRef(null)
  const [muted, setMuted] = useState(true) // start muted; autoplay policies require a gesture
  const [ready, setReady] = useState(false)
  const [available, setAvailable] = useState(true)
  const duckedRef = useRef(false)

  useEffect(() => {
    const el = new Audio()
    el.loop = true
    el.volume = 0.35
    el.preload = 'none'
    el.onerror = () => setAvailable(false)
    audioElRef.current = el
    return () => {
      el.pause()
      el.src = ''
    }
  }, [])

  const track = useCallback((name) => {
    const el = audioElRef.current
    const src = audioSources[name]
    if (!el || !src) return
    if (el.dataset.name === name) return
    el.dataset.name = name
    el.src = src
    if (!muted) {
      el.play().catch(() => setAvailable(false))
    }
    setReady(true)
  }, [muted])

  const duck = useCallback((active) => {
    const el = audioElRef.current
    if (!el) return
    duckedRef.current = active
    el.volume = active ? 0.08 : 0.35
  }, [])

  const toggleMuted = useCallback(() => {
    setMuted((prev) => {
      const next = !prev
      const el = audioElRef.current
      if (el) {
        if (next) {
          el.pause()
        } else if (el.src) {
          el.play().catch(() => setAvailable(false))
        }
      }
      return next
    })
  }, [])

  return (
    <AudioCtx.Provider value={{ track, duck, muted, toggleMuted, ready, available }}>
      {children}
    </AudioCtx.Provider>
  )
}

export function useAudio() {
  const ctx = useContext(AudioCtx)
  if (!ctx) throw new Error('useAudio must be used within AudioProvider')
  return ctx
}
