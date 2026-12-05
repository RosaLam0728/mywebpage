import Button from './Button.jsx';
import Reveal from './Reveal.jsx';
import { MusicNoteIcon, YoutubeIcon, CheckIcon } from './Icons.jsx';
import { YT_URL } from '../data.js';

const HIGHLIGHT_CHIPS = ['逢星期六 15:00 – 16:00', '每班只取 6 人', 'HK$500 可全數抵扣學費'];

/** ChronoTask-style floating widget cards (decorative, large screens only). */
function FloatingCards() {
  return (
    <div aria-hidden="true" className="pointer-events-none hidden xl:block">
      {/* Sticky note, top-left */}
      <div className="absolute left-10 top-14 w-44 -rotate-6">
        <div className="relative rounded-xl bg-yellow-100 p-4 shadow-card ring-1 ring-yellow-200">
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-red-500 shadow" />
          <p className="text-sm leading-snug text-ink/80">
            每週練習詩歌，主日獻唱更有把握。
          </p>
        </div>
      </div>

      {/* Trial progress card, bottom-left */}
      <div className="absolute bottom-14 left-8 w-56 -rotate-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-soft">
        <p className="text-sm font-semibold text-ink">本期體驗課</p>
        <div className="mt-2 space-y-2 text-xs text-gray-500">
          <p>聲樂根基 · 週六班</p>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
            <div className="h-full w-1/2 rounded-full bg-brand" />
          </div>
          <p>已報名 3 / 6 · 餘額有限</p>
        </div>
      </div>

      {/* Reminders card, top-right */}
      <div className="absolute right-10 top-14 w-52 rotate-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-soft">
        <p className="text-sm font-semibold text-ink">節期獻唱提醒</p>
        <div className="mt-2 text-xs text-gray-500">
          <p>聖誕聯合詩班 · 12 月</p>
          <span className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-brand-soft px-2 py-1 font-semibold text-brand-dark">
            12月20日 獻唱
          </span>
        </div>
      </div>

      {/* Trial price card, bottom-right */}
      <div className="absolute bottom-14 right-8 flex w-56 rotate-3 items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-soft">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand text-white">
          <CheckIcon className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-semibold text-ink">體驗課 HK$500</p>
          <p className="text-xs text-gray-500">可全數抵扣學費</p>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" aria-label="GISM 聖樂課程" className="px-3 pt-4 sm:px-5">
      <div className="relative mx-auto w-full max-w-[90rem] overflow-hidden rounded-[2rem] border border-gray-200 bg-[#F7F8FA] shadow-soft">
        {/* Dot-grid texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,#D8DBE0_1px,transparent_1px)] [background-size:18px_18px]"
        />
        {/* Soft blue glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"
        />

        <FloatingCards />

        <div className="relative flex flex-col items-center px-6 pb-20 pt-20 text-center sm:pt-24 lg:pb-28 lg:pt-28">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-1.5 text-xs font-semibold tracking-wide text-gray-600 shadow-card">
              <MusicNoteIcon className="h-3.5 w-3.5 text-brand" />
              2027 春季聖樂課程 · 現正招生
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-7 font-heading text-5xl font-medium tracking-tight text-ink sm:text-6xl lg:text-[5.25rem] lg:leading-[1.05]">
              Music is Your Life
              <span className="mt-3 block text-3xl font-medium tracking-tight text-gray-400 sm:text-4xl lg:text-5xl">
                聖樂豐富你的人生
              </span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-500 sm:text-lg">
              GISM 助你愛上聖樂、學會歌唱。由呼吸發聲到自信獻唱，
              小班教學讓每一位學員都被聽見。
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button href="#contact" size="lg">
                立即報名
              </Button>
              <Button
                href={YT_URL}
                variant="outline"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                <YoutubeIcon className="h-5 w-5 text-brand" />
                觀看介紹影片
              </Button>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
              {HIGHLIGHT_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-gray-200 bg-white px-4 py-1.5 text-xs font-semibold text-gray-600 shadow-card sm:text-sm"
                >
                  {chip}
                </span>
              ))}
            </div>
            <p className="mt-5 text-xs text-gray-400">
              已有 1,200+ 位學員在 GISM 展開他們的聖樂旅程
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
