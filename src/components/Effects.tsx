'use client'
import { useEffect, useRef, useState } from 'react'

// with sound on, only the video that is mostly on screen is heard
function applySound(on: boolean) {
  const videos = Array.from(document.querySelectorAll<HTMLVideoElement>('video.hero-video, video.side-video'))
  let best: HTMLVideoElement | undefined
  let most = 0.3
  videos.forEach(v => {
    const box = v.getBoundingClientRect()
    const seen = (Math.min(box.bottom, window.innerHeight) - Math.max(box.top, 0)) / (box.height || 1)
    if (on && !document.hidden && seen > most) { best = v; most = seen }
  })
  videos.forEach(v => { v.muted = v !== best })
  const video = best
  if (video && video.paused) video.play().catch(() => { video.muted = true; video.play().catch(() => {}) })
}

export default function Effects() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const [sound, setSound] = useState(false)

  // sound is on by default: start with it if the browser allows, otherwise on the first click, tap or key press
  useEffect(() => {
    const hero = document.querySelector<HTMLVideoElement>('video.hero-video')
    if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const events = ['pointerup', 'keydown']
    const stop = () => events.forEach(name => window.removeEventListener(name, start))
    const start = (e: Event) => {
      stop()
      if ((e.target as Element).closest?.('.sound-toggle')) return
      applySound(true)
      setSound(true)
    }
    events.forEach(name => window.addEventListener(name, start))
    hero.muted = false
    hero.play().then(() => { stop(); setSound(true) }).catch(() => { hero.muted = true; hero.play().catch(() => {}) })
    return stop
  }, [])

  useEffect(() => {
    if (!sound) return
    const update = () => applySound(true)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    document.addEventListener('visibilitychange', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [sound])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.documentElement

    // reveal elements as they scroll into view
    const observer = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); observer.unobserve(e.target) }
    }), { threshold: 0.08 })
    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el))
    root.classList.add('fx')

    // side videos load and play only when they are near the screen
    const videos = new IntersectionObserver(entries => entries.forEach(e => {
      const video = e.target as HTMLVideoElement
      if (e.isIntersecting) video.play().catch(() => {})
      else video.pause()
    }), { rootMargin: '150px' })
    document.querySelectorAll('video.side-video').forEach(el => videos.observe(el))

    // cursor glow: the dot follows instantly, the ring catches up quickly
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    let x = -100, y = -100, rx = -100, ry = -100, frame = 0
    const follow = () => {
      rx += (x - rx) * 0.35
      ry += (y - ry) * 0.35
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      frame = Math.abs(x - rx) + Math.abs(y - ry) > 0.5 ? requestAnimationFrame(follow) : 0
    }
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY
      root.classList.add('pointer')
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      if (!frame) frame = requestAnimationFrame(follow)
      const target = e.target as Element
      ring.current?.classList.toggle('over', !!target.closest('a, button'))
      // spotlight that follows the mouse inside cards
      const card = target.closest<HTMLElement>('.card, .case')
      if (card) {
        const box = card.getBoundingClientRect()
        card.style.setProperty('--x', `${x - box.left}px`)
        card.style.setProperty('--y', `${y - box.top}px`)
      }
    }
    if (fine) window.addEventListener('pointermove', move, { passive: true })

    return () => {
      observer.disconnect()
      videos.disconnect()
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(frame)
      root.classList.remove('fx', 'pointer')
    }
  }, [])

  return (
    <>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div className="progress" aria-hidden="true" />
      <button type="button" className="sound-toggle" aria-label={sound ? 'Turn sound off' : 'Turn sound on'} aria-pressed={sound} onClick={() => { applySound(!sound); setSound(!sound) }}>
        {sound ? '🔊' : '🔇'}<span> {sound ? 'Sound off' : 'Sound on'}</span>
      </button>
    </>
  )
}
