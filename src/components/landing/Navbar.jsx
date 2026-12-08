import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Drawer } from 'antd'
import { Menu, X } from 'lucide-react'
import { Button, Logo } from '../ui'
import { NAV_LINKS } from '../../data/landing'
import { cn } from '../../lib/cn'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20)
    on(); window.addEventListener('scroll', on)
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header className={cn('fixed inset-x-0 top-0 z-50 transition-all', scrolled ? 'bg-ink-900/95 shadow-lg backdrop-blur' : 'bg-transparent')}>
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 py-4">
        <Logo dark />
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((l) => <a key={l.href} href={l.href} className="text-sm !text-neutral-300 transition hover:!text-gold-300">{l.label}</a>)}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Link to="/login" className="text-sm font-medium text-white hover:text-gold-300">Login</Link>
          <Button as="a" href="#contact">Book a Demo</Button>
        </div>
        <button className="text-white lg:hidden" onClick={() => setOpen(true)} aria-label="Menu"><Menu /></button>
      </div>
      <Drawer open={open} onClose={() => setOpen(false)} placement="right" size={300} closable={false}
        styles={{ body: { background: '#0a0a0a', padding: 24 }, header: { display: 'none' } }}>
        <div className="mb-6 flex items-center justify-between"><Logo dark /><button onClick={() => setOpen(false)} className="text-white" aria-label="Close menu"><X /></button></div>
        {NAV_LINKS.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-3 text-base text-neutral-300 hover:text-gold-300">{l.label}</a>)}
        <div className="mt-6 flex flex-col gap-3">
          <Button to="/login" variant="outlineLight" fullWidth>Login</Button>
          <Button href="#contact" fullWidth onClick={() => setOpen(false)}>Book a Demo</Button>
        </div>
      </Drawer>
    </header>
  )
}
