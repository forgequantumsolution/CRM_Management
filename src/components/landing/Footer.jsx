import { Mail, MapPin, Phone } from 'lucide-react'
import { Logo } from '../ui'
import { FOOTER_LINKS } from '../../data/landing'
import { BRAND } from '../../data/brand'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-ink-950 text-neutral-400">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo dark />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{BRAND.tagline}: attendance, tracking, sales and AI in one platform.</p>
          <ul className="mt-6 space-y-2 text-sm">
            <li className="flex items-center gap-2"><Mail className="size-4 text-gold-500" />hello@example.com</li>
            <li className="flex items-center gap-2"><Phone className="size-4 text-gold-500" />+91 00000 00000</li>
            <li className="flex items-center gap-2"><MapPin className="size-4 text-gold-500" />Mumbai, India</li>
          </ul>
        </div>
        {Object.entries(FOOTER_LINKS).map(([title, links]) => (
          <div key={title}>
            <p className="text-sm font-semibold text-white">{title}</p>
            <ul className="mt-4 space-y-2.5 text-sm">{links.map((l) => <li key={l}><a href="#" className="hover:text-gold-300">{l}</a></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/5 py-6 text-center text-xs">© {YEAR} {BRAND.name}{BRAND.suffix}. All rights reserved.</div>
    </footer>
  )
}
