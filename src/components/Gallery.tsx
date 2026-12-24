'use client'
import { useState } from 'react'
import Image from 'next/image'

type Screen = [file: string, label: string]

export default function Gallery({ screens, wide = false, name }: { screens: Screen[]; wide?: boolean; name: string }) {
  const [index, setIndex] = useState(0)
  const [file, label] = screens[index]
  return (
    <div className={wide ? 'gallery wide' : 'gallery'}>
      <div className="viewer" tabIndex={0} role="region" aria-label={`${name}: ${label}. Scroll to see the full screen`}>
        <Image key={file} src={file} alt={`${name} - ${label}`} width={wide ? 1200 : 390} height={wide ? 800 : 844}
          sizes={wide ? '(max-width: 900px) 92vw, 640px' : '280px'} />
      </div>
      <div className="pills">
        {screens.map(([f, l], i) => (
          <button key={f} aria-pressed={i === index} onClick={() => setIndex(i)}>{l}</button>
        ))}
      </div>
    </div>
  )
}
