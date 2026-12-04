import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Menu, X, ArrowUpRight, Instagram, Linkedin, Facebook } from 'lucide-react'

const navItems = [
  ['Home', '/'],
  ['Website Services', '/services'],
  ['Our Work', '/work'],
  ['Digital Solutions', '/digital-solutions'],
  ['About', '/about'],
  ['Contact', '/contact'],
]

export function Layout() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className="bg-forest text-white text-xs">
        <div className="container-pkd flex justify-between py-2.5">
          <span className="text-white/75">Digital solutions for businesses across South Africa</span>
          <a href="mailto:anele376@gmail.com" className="hidden sm:inline hover:text-gold">anele376@gmail.com</a>
        </div>
      </div>
      <header className="sticky top-0 z-50 border-b border-black/5 bg-paper/95 backdrop-blur">
        <div className="container-pkd flex h-[78px] items-center justify-between">
          <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <div className="grid h-10 w-10 place-items-center rounded-full border border-gold/70 text-forest">
              <span className="font-heading text-xl font-extrabold">P</span>
            </div>
            <div className="leading-tight">
              <div className="font-heading text-[15px] font-extrabold tracking-[.08em] text-forest">PROTEA KHULA</div>
              <div className="mt-1 text-[9px] font-bold tracking-[.32em] text-gold">DIGITAL</div>
            </div>
          </Link>
          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map(([label, path]) => (
              <NavLink key={path} to={path} end={path === '/'} className={({isActive}) => `text-[13px] font-semibold transition ${isActive ? 'text-forest' : 'text-charcoal/65 hover:text-forest'}`}>
                {label}
              </NavLink>
            ))}
          </nav>
          <Link to="/contact" className="btn-primary hidden !px-4 !py-3 text-xs lg:inline-flex">Start a project <ArrowUpRight size={15}/></Link>
          <button aria-label="Toggle navigation" onClick={() => setOpen(!open)} className="rounded-md p-2 text-forest lg:hidden">{open ? <X/> : <Menu/>}</button>
        </div>
        {open && <nav className="border-t border-black/5 bg-paper px-5 py-4 lg:hidden">
          <div className="container-pkd flex flex-col gap-1">
            {navItems.map(([label, path]) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)} className={({isActive}) => `rounded-md px-3 py-3 text-sm font-semibold ${isActive ? 'bg-forest/5 text-forest' : 'text-charcoal'}`}>{label}</NavLink>)}
            <Link to="/contact" onClick={() => setOpen(false)} className="btn-primary mt-2">Start a project <ArrowUpRight size={16}/></Link>
          </div>
        </nav>}
      </header>
      <main><Outlet/></main>
      <footer className="bg-[#102f23] text-white">
        <div className="container-pkd grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="font-heading text-lg font-extrabold tracking-[.08em]">PROTEA KHULA <span className="text-gold">DIGITAL</span></div>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">We design and develop thoughtful digital experiences that help South African businesses show up, stand out and move forward.</p>
            <div className="mt-6 flex gap-3 text-white/70">
              <a href="#" aria-label="Instagram" className="rounded-full border border-white/20 p-2 hover:text-gold"><Instagram size={17}/></a>
              <a href="#" aria-label="LinkedIn" className="rounded-full border border-white/20 p-2 hover:text-gold"><Linkedin size={17}/></a>
              <a href="#" aria-label="Facebook" className="rounded-full border border-white/20 p-2 hover:text-gold"><Facebook size={17}/></a>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[.18em] text-gold">Explore</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-white/70">
              {navItems.slice(1).map(([label,path]) => <Link key={path} to={path} className="hover:text-white">{label}</Link>)}
            </div>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[.18em] text-gold">Start a conversation</h3>
            <p className="mt-5 text-sm leading-7 text-white/70">Have a website idea? Tell us what you are building and we'll help you plan the next step.</p>
            <a href="mailto:anele376@gmail.com" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-gold">anele376@gmail.com <ArrowUpRight size={15}/></a>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="container-pkd flex flex-col justify-between gap-2 py-5 text-xs text-white/45 sm:flex-row">
            <span>© {new Date().getFullYear()} Protea Khula Digital. All rights reserved.</span>
            <span className="flex items-center gap-4"><Link to="/privacy" className="hover:text-white">Privacy notice</Link><span>Web Design · Development · Digital Growth</span></span>
          </div>
        </div>
      </footer>
    </>
  )
}
