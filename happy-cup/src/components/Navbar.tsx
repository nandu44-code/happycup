'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu as MenuIcon, X, ArrowUpRight } from 'lucide-react';
const links = [{ href: '/', label: 'Home' }, { href: '/menu', label: 'Menu' }, { href: '/story', label: 'Our story' }, { href: '/gallery', label: 'Gallery' }, { href: '/visit', label: 'Visit us' }];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><Link href="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark">h<span>c</span>.</span><span className="brand-name">happy cup<small>COFFEE · FOOD · GOOD MOOD</small></span></Link><nav className="desktop-nav">{links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}</nav><Link className="nav-cta" href="/visit">Come say hello <ArrowUpRight size={15}/></Link><button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <MenuIcon/>}</button>{open && <nav className="mobile-nav">{links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}<Link href="/visit" onClick={() => setOpen(false)}>Come say hello ↗</Link></nav>}</header>;
}
