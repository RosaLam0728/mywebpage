import { useEffect, useState } from 'react';
import Button from './Button.jsx';
import { MusicNoteIcon, MenuIcon, CloseIcon } from './Icons.jsx';
import { NAV_LINKS } from '../data.js';

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="GISM 回到頁首">
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ink text-lagoon shadow-soft">
        <MusicNoteIcon className="h-5 w-5" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-xl font-extrabold tracking-wide text-ink">GISM</span>
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-ink/50">
          Music is Your Life
        </span>
      </span>
    </a>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-md transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-ink/5 bg-mist/85 shadow-soft'
          : 'border-b border-transparent bg-mist/70'
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-12">
        <Logo />

        {/* Desktop navigation */}
        <nav aria-label="主選單" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-1 py-2 text-sm font-semibold text-ink/70 transition-colors duration-200 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon"
            >
              {link.label}
            </a>
          ))}
          <Button href="#contact" size="sm">
            立即報名
          </Button>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? '關閉選單' : '開啟選單'}
          className="flex h-10 w-10 items-center justify-center rounded-2xl text-ink transition-colors hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon md:hidden"
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav aria-label="流動版主選單" className="flex flex-col gap-1 px-5 pb-6 pt-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 font-semibold text-ink/80 transition-colors hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon"
            >
              {link.label}
            </a>
          ))}
          <Button href="#contact" className="mt-3" onClick={() => setOpen(false)}>
            立即報名
          </Button>
        </nav>
      </div>
    </header>
  );
}
