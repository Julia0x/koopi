'use client'

import Link from 'next/link'
import { useRef, useState, useSyncExternalStore } from 'react'
import { ArrowDownRight, Pause, Play } from 'lucide-react'

const motionQuery = '(prefers-reduced-motion: reduce)'

function subscribeToMotionPreference(onChange: () => void) {
  const preference = window.matchMedia(motionQuery)
  preference.addEventListener('change', onChange)
  return () => preference.removeEventListener('change', onChange)
}

export function HeroSection() {
  const video = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const reduceMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(motionQuery).matches,
    () => true,
  )

  function toggleVideo() {
    const background = video.current
    if (!background) return
    if (background.paused) {
      void background.play().catch(() => setIsPlaying(false))
    } else {
      background.pause()
    }
  }

  return (
    <section className="home-hero relative isolate flex items-end overflow-hidden" aria-labelledby="home-hero-heading">
      <video
        ref={video}
        className="home-hero-video absolute inset-0 size-full object-cover"
        poster="/koopi-packing-poster.webp"
        src={reduceMotion ? undefined : '/koopi-packing.mp4'}
        autoPlay={!reduceMotion}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        aria-hidden="true"
      />
      <div className="home-hero-scrim absolute inset-0" aria-hidden="true" />

      <div className="home-hero-content home-site-frame relative w-full">
        <h1 id="home-hero-heading" className="home-hero-title font-sans">
          Your shop.<br />One link.
        </h1>
        <p className="home-hero-description text-pretty">
          Turn your Instagram or Facebook business into an online store. Share it anywhere and take orders in one place.
        </p>
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between">
          <Link className="home-pill home-pill-solid" href="/signup">Try free</Link>
          <div className="flex items-center gap-2.5">
            <a className="home-pill home-pill-outline" href="#how-it-works">
              <ArrowDownRight size={18} aria-hidden="true" />
              See how it works
            </a>
            {!reduceMotion && (
              <button
                type="button"
                className="home-pill home-pill-outline home-video-toggle"
                onClick={toggleVideo}
                aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
              >
                {isPlaying ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
