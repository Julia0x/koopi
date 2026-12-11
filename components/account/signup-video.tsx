'use client'

import { useRef, useState, useSyncExternalStore } from 'react'
import { Pause, Play } from 'lucide-react'

const autoplayQuery = '(min-width: 650px) and (prefers-reduced-motion: no-preference)'

function canAutoplay() {
  return window.matchMedia(autoplayQuery).matches
}

function subscribeToAutoplay(onChange: () => void) {
  const query = window.matchMedia(autoplayQuery)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

export function SignupVideo() {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const autoplay = useSyncExternalStore(subscribeToAutoplay, canAutoplay, () => false)

  function togglePlayback() {
    const clip = video.current
    if (!clip) return
    if (clip.paused) {
      void clip.play().catch(() => setPlaying(false))
    } else {
      clip.pause()
    }
  }

  return (
    <>
      <video
        ref={video}
        className="account-visual-video"
        poster="/koopi-pottery-poster.webp"
        src={autoplay ? '/koopi-pottery.mp4' : undefined}
        autoPlay={autoplay}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEmptied={() => setPlaying(false)}
        aria-hidden="true"
      />
      {autoplay && (
        <button
          type="button"
          className="account-video-toggle"
          aria-label={playing ? 'Pause background video' : 'Play background video'}
          onClick={togglePlayback}
        >
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
        </button>
      )}
    </>
  )
}
