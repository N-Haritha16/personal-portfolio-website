import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { navLinks } from '../../assets/data/navLinks'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#07111f]/85 backdrop-blur">
      <nav className="container flex items-center justify-between py-4">
        <a href="#home" className="font-display text-xl font-bold text-white">Portfolio</a>

        <div className="hidden gap-6 md:flex">
          {navLinks.map((item) => (
            <a key={item.label} href={item.href} className="text-sm text-slate-300 transition hover:text-white">
              {item.label}
            </a>
          ))}
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="container flex flex-col gap-4 border-t border-white/10 py-4 md:hidden">
          {navLinks.map((item) => (
            <a key={item.label} href={item.href} onClick={() => setOpen(false)} className="text-slate-300">
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}