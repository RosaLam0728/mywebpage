import Button from './Button.jsx';
import Reveal from './Reveal.jsx';
import { MusicNoteIcon, YoutubeIcon, ArrowRightIcon } from './Icons.jsx';
import { YT_URL } from '../data.js';

const TRIAL_ROWS = [
  { term: '日期', detail: '逢星期六' },
  { term: '時間', detail: '15:00 – 16:00' },
  { term: '名額', detail: '每班 6 人' },
  { term: '學費', detail: 'HK$500（可全數抵扣學費）' },
];

export default function Hero() {
  return (
    <section
      id="top"
      aria-label="GISM 聖樂課程"
      className="relative overflow-hidden bg-ink pb-28 pt-16 text-mist sm:pt-24 lg:pb-40 lg:pt-28"
    >
      {/* Organic background shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-8 h-96 w-96 rounded-full bg-lagoon/25 blur-3xl" />
        <div className="absolute -right-24 top-1/3 h-[28rem] w-[28rem] rounded-full bg-sand/20 blur-3xl" />
        <div className="absolute -bottom-16 left-1/3 h-72 w-72 rounded-full bg-lagoon-dark/30 blur-3xl" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12">
        {/* Copy */}
        <div className="flex flex-col items-start">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-lagoon-soft backdrop-blur-md">
              <MusicNoteIcon className="h-3.5 w-3.5" />
              2026 春季聖樂課程 · 現正招生
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-6 font-heading text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">
              Music is <span className="text-lagoon">Your Life</span>
              <span className="mt-4 block text-2xl font-bold text-mist/85 sm:text-3xl">
                聖樂豐富你的人生
              </span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-mist/75 sm:text-lg">
              GISM 助你愛上聖樂、學會歌唱。由呼吸發聲到自信獻唱，
              我們的聖樂課程採小班教學，讓每一位學員都被聽見。
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href="#contact" size="lg">
                立即報名 <ArrowRightIcon className="h-4 w-4" />
              </Button>
              <Button
                href={YT_URL}
                variant="outline-light"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                <YoutubeIcon className="h-5 w-5" />
                觀看介紹影片
              </Button>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <p className="mt-6 text-sm text-mist/55">
              已有 1,200+ 位學員在 GISM 展開他們的聖樂旅程
            </p>
          </Reveal>
        </div>

        {/* Frosted trial-class card */}
        <Reveal delay={200} className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[2.5rem] bg-lagoon/20 blur-2xl"
          />
          <div className="relative rounded-4xl border border-white/15 bg-white/10 p-6 shadow-soft backdrop-blur-md sm:p-8">
            <div className="flex items-center justify-between">
              <p className="font-heading text-lg font-bold text-mist">體驗課 Trial Class</p>
              <span className="rounded-full bg-lagoon/20 px-3 py-1 text-xs font-semibold text-lagoon-soft">
                現正開放
              </span>
            </div>
            <dl className="mt-5 space-y-3 text-sm">
              {TRIAL_ROWS.map((row) => (
                <div
                  key={row.term}
                  className="flex items-center justify-between gap-4 border-b border-white/10 pb-3 last:border-b-0 last:pb-0"
                >
                  <dt className="shrink-0 text-mist/60">{row.term}</dt>
                  <dd className="text-right font-semibold text-mist">{row.detail}</dd>
                </div>
              ))}
            </dl>
            <Button href="#contact" className="mt-6 w-full">
              立即報名
            </Button>
            <p className="mt-3 text-center text-xs text-mist/55">先體驗，再展開你的聖樂旅程</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
