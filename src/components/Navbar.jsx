import { useEffect, useState } from 'react';
import Button from './Button.jsx';
import { MusicNoteIcon, MenuIcon, CloseIcon, YoutubeIcon } from './Icons.jsx';
import { NAV_LINKS, YT_URL } from '../data.js';

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="GISM 回到頁首">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white">
        <MusicNoteIcon className="h-5 w-5" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-lg font-bold tracking-wide text-ink">GISM</span>
        <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.26em] text-gray-400">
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
      className={`sticky top-0 z-50 bg-white/85 backdrop-blur transition-all duration-300 ${
        scrolled || open ? 'border-b border-gray-200 shadow-soft' : 'border-b border-gray-200/60'
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:h-[4.5rem] sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop navigation */}
        <nav aria-label="主選單" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-1 py-2 text-sm font-medium text-gray-500 transition-colors duration-200 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a
            href={YT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <YoutubeIcon className="h-4 w-4 text-brand" />
            介紹影片
          </a>
          <Button href="#contact" variant="outline" size="sm">
            立即報名
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? '關閉選單' : '開啟選單'}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-ink transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand md:hidden"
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
        <nav aria-label="流動版主選單" className="flex flex-col gap-1 px-4 pb-5 pt-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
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
