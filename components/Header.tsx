'use client';
import Logo from './Logo';
import { useState } from 'react';
const links = [['HOME', '#home'], ['DESTINATION', '#destinations'], ['SERVICES', '#services'], ['FAQ', '#faq'], ['CONTACT', '#contact']];
export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className='site'><div className='wrap nav'>
    <Logo />
    <nav className={open ? 'links open' : 'links'}>{links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}</nav>
    <div className='actions'><span className='heart' aria-hidden='true'>♡</span><div className='profile'><span className='avatar'>M</span><span className='profile-text'><small>Hello!</small><strong>Marko <span aria-hidden='true'>⌄</span></strong></span></div>
    <button className='burger' aria-label='Toggle menu' aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /><span /></button></div>
  </div></header>;
}
