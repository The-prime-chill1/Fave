import { useEffect, useRef, useState } from 'react'
import { useAudio } from './AudioManager.jsx'
import styles from './VideoPlayer.module.css'

function formatTime(sec) {
  if (!Number.isFinite(sec)) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

export default function VideoPlayer({ src, poster, onNext, onPrev, label }) {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(0.9)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const { duck } = useAudio()

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    setPlaying(false)
    setProgress(0)
    v.load()
  }, [src])

  useEffect(() => {
    duck(playing)
    return () => duck(false)
  }, [playing, duck])

  const toggle = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play().catch(() => {})
      setPlaying(true)
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  const onTimeUpdate = () => {
    const v = videoRef.current
    if (!v) return
    setProgress(v.currentTime)
    setDuration(v.duration || 0)
  }

  const seek = (e) => {
    const v = videoRef.current
    if (!v || !duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = (e.clientX - rect.left) / rect.width
    v.currentTime = ratio * duration
  }

  const changeVolume = (e) => {
    const val = Number(e.target.value)
    setVolume(val)
    if (videoRef.current) videoRef.current.volume = val
    setMuted(val === 0)
  }

  const toggleMute = () => {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.frame}>
        <video
          ref={videoRef}
          className={styles.video}
          src={src}
          poster={poster}
          playsInline
          onTimeUpdate={onTimeUpdate}
          onLoadedMetadata={onTimeUpdate}
          onEnded={() => setPlaying(false)}
          onClick={toggle}
        />

        {!playing && (
          <button type="button" className={styles.playOverlay} onClick={toggle} aria-label="Play video">
            <span className={styles.playIcon}>▶</span>
          </button>
        )}

        {(onPrev || onNext) && (
          <div className={styles.arrows}>
            {onPrev && (
              <button type="button" onClick={onPrev} aria-label="Previous video" className={styles.arrowBtn}>
                ‹
              </button>
            )}
            {onNext && (
              <button type="button" onClick={onNext} aria-label="Next video" className={styles.arrowBtn}>
                ›
              </button>
            )}
          </div>
        )}
      </div>

      <div className={styles.controls}>
        <button type="button" onClick={toggle} className={styles.iconBtn} aria-label={playing ? 'Pause' : 'Play'}>
          {playing ? '❚❚' : '▶'}
        </button>

        <span className={styles.time}>{formatTime(progress)}</span>

        <div
          className={styles.seekTrack}
          onClick={seek}
          role="slider"
          aria-label="Seek"
          aria-valuemin={0}
          aria-valuemax={duration}
          aria-valuenow={progress}
          tabIndex={0}
        >
          <div className={styles.seekFill} style={{ width: duration ? `${(progress / duration) * 100}%` : '0%' }} />
        </div>

        <span className={styles.time}>{formatTime(duration)}</span>

        <button type="button" onClick={toggleMute} className={styles.iconBtn} aria-label={muted ? 'Unmute' : 'Mute'}>
          {muted || volume === 0 ? '🔇' : '🔊'}
        </button>

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={muted ? 0 : volume}
          onChange={changeVolume}
          className={styles.volumeSlider}
          aria-label="Volume"
        />
      </div>

      {label && <p className={styles.label}>{label}</p>}
    </div>
  )
}
