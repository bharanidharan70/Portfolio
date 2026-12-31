'use client'
import { useEffect, useRef } from 'react'

export default function Effects() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)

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
    </>
  )
}
