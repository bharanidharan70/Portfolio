'use client'
import { useEffect, useRef } from 'react'
import styles from '@/styles/Cursor.module.css'

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  let rx = 0, ry = 0

  useEffect(() => {
    let mx = 0, my = 0

    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY
      if (dotRef.current) {
        dotRef.current.style.left = mx + 'px'
        dotRef.current.style.top = my + 'px'
      }
    }

    let frame = 0
    const animate = () => {
      rx += (mx - rx) * 0.12
      ry += (my - ry) * 0.12
      if (ringRef.current) {
        ringRef.current.style.left = rx + 'px'
        ringRef.current.style.top = ry + 'px'
      }
      frame = requestAnimationFrame(animate)
    }

    // one delegated listener, so links rendered later also react
    const onOver = (e: MouseEvent) => {
      const hovering = !!(e.target as Element).closest('a, button, [data-hover]')
      dotRef.current?.classList.toggle(styles.big, hovering)
      ringRef.current?.classList.toggle(styles.bigRing, hovering)
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    animate()

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className={styles.dot} />
      <div ref={ringRef} className={styles.ring} />
    </>
  )
}
