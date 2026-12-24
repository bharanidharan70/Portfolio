'use client'
import { useState } from 'react'

const links = [['#work', 'Work'], ['#experience', 'Experience'], ['#skills', 'Skills'], ['#about', 'About'], ['#contact', 'Contact']]

export default function Menu() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button className="menu-btn" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="nav-links" className={open ? 'links open' : 'links'}>
        {links.map(([href, label]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
    </>
  )
}
