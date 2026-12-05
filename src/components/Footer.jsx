import Button from './Button.jsx';
import { MusicNoteIcon, YoutubeIcon } from './Icons.jsx';
import { NAV_LINKS, YT_URL } from '../data.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        {/* Brand */}
        <div>
          <a href="#top" className="flex items-center gap-2.5" aria-label="GISM 回到頁首">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white">
              <MusicNoteIcon className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-heading text-lg font-bold tracking-wide">GISM</span>
              <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.26em] text-white/50">
                Music is Your Life
              </span>
            </span>
          </a>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            To help people love music and learn music —
            助你愛上聖樂、學會獻唱，由第一個音開始。
          </p>
          <a
            href={YT_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GISM 的 YouTube 頻道"
            className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <YoutubeIcon className="h-5 w-5" />
          </a>
        </div>

        {/* Quick links */}
        <nav aria-label="頁尾選單">
          <h2 className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-white/50">
            快速連結
          </h2>
          <ul className="mt-5 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-lg text-sm font-medium text-white/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA */}
        <div>
          <h2 className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-white/50">
            立即開始
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-white/60">
            體驗課名額每班只取 6 人，即刻預約，讓聖樂豐富你的人生。
          </p>
          <Button href="#contact" className="mt-6">
            立即報名
          </Button>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-white/40 sm:flex-row sm:px-6 lg:px-8">
          <p>© {year} GISM. Music is Your Life.</p>
          <p>為熱愛聖樂的你而設 · Made for people who love music</p>
        </div>
      </div>
    </footer>
  );
}
