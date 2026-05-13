'use client';

import { useEffect, useState } from 'react';
import { navItems } from '@/data/navigation';
import MobileMenu from './MobileMenu';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`app-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="app-header-main">

          <div className="app-header-brand">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open Menu"
              className="app-menu-button group"
            >
              <span className="absolute top-0 inset-x-0 h-px bg-[#917955] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              <span className="absolute bottom-0 inset-x-0 h-px bg-[#917955] origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              <span className="relative z-10 flex h-[.7em] w-[1.5em] flex-col items-stretch justify-between">
                <span className="block h-[2px] w-full bg-[#917955]" />
                <span className="block h-[2px] w-full bg-[#917955]" />
              </span>
            </button>

            <a href="#" className="app-logo-link">
              <img
                src="/assets/logos/mansour-logo.svg"
                alt="Mansour Holding"
                className="app-logo"
              />
            </a>
          </div>

          <nav dir="rtl" className="app-nav">
            <ul className="app-nav-list">
              {navItems.map((item, index) => (
                <li key={item.label} className="flex items-stretch">
                  <a
                    href={item.href}
                    className={`app-nav-link group${index === 0 ? ' is-active' : ''}`}
                  >
                    {item.label}
                    <span className={`absolute bottom-[1.3em] inset-x-0 h-px bg-[#917955] transition-transform duration-300 ${
                      index === 0 ? 'scale-x-100 origin-start' : 'scale-x-0 origin-start group-hover:scale-x-100'
                    }`} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="app-language">
            <button>العربية</button>
            <button className="app-language-secondary">English</button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
