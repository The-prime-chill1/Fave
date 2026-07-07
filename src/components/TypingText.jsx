import { useEffect, useRef, useState } from 'react'

/**
 * Renders `text` one character at a time.
 * speed: ms per character (spec default: 80ms)
 * onDone: called once typing finishes
 */
export default function TypingText({
  text,
  speed = 80,
  as: Tag = 'p',
  className,
  startDelay = 0,
  onDone,
  cursor = true,
}) {
  const [shown, setShown] = useState('')
  const [done, setDone] = useState(false)
  const reduceMotion = useRef(
    typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  ).current

  useEffect(() => {
    setShown('')
    setDone(false)

    if (reduceMotion) {
      setShown(text)
      setDone(true)
      onDone?.()
      return
    }

    let i = 0
    let raf
    const start = setTimeout(() => {
      const tick = () => {
        i += 1
        setShown(text.slice(0, i))
        if (i < text.length) {
          raf = setTimeout(tick, speed)
        } else {
          setDone(true)
          onDone?.()
        }
      }
      tick()
    }, startDelay)

    return () => {
      clearTimeout(start)
      clearTimeout(raf)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, speed, startDelay])

  return (
    <Tag className={className}>
      {shown}
      {cursor && !done && <span aria-hidden="true" className="typing-cursor">|</span>}
      <span className="sr-only">{text}</span>
    </Tag>
  )
}
