import { useId } from 'react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';

const MOMENTS = [
  { title: '2025 夏夜聖樂獻唱會', tag: '演出', from: '#1D6FF2', to: '#0B3E8F', note: '#FFFFFF' },
  { title: '週末詩歌敬拜工作坊', tag: '工作坊', from: '#E8EAEE', to: '#C9CDD4', note: '#14161A' },
  { title: '聖誕節期聯合詩班獻唱', tag: '演出', from: '#1559C7', to: '#14161A', note: '#FFFFFF' },
  { title: '兒童詩歌合唱體驗日', tag: '活動', from: '#EAF2FE', to: '#9CC3F9', note: '#14161A' },
  { title: '學員詩歌錄音日', tag: '錄音', from: '#14161A', to: '#1D6FF2', note: '#FFFFFF' },
  { title: '畢業獻唱《一生頌讚》', tag: '演出', from: '#C9CDD4', to: '#EAF2FE', note: '#14161A' },
];

/** Decorative gradient artwork so the gallery never depends on external images. */
function MomentArt({ from, to, note }) {
  const gradientId = `g-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-105"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${gradientId})`} />
      <circle cx="322" cy="58" r="92" fill="#FFFFFF" opacity="0.16" />
      <circle cx="58" cy="244" r="112" fill="#14161A" opacity="0.14" />
      <ellipse
        cx="200"
        cy="150"
        rx="152"
        ry="92"
        fill="#FFFFFF"
        opacity="0.1"
        transform="rotate(-18 200 150)"
      />
      <g
        transform="translate(164 100) scale(2.6)"
        fill="none"
        stroke={note}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      >
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </g>
    </svg>
  );
}

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="scroll-mt-24 border-y border-gray-200 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio · 作品集"
          title="舞台上閃亮的你"
          description="學員獻唱會、工作坊與詩班獻唱的精彩時刻 — 每一次獻唱，都是 GISM 學員成長的見證。"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {MOMENTS.map((moment, index) => (
            <Reveal key={moment.title} delay={(index % 3) * 120}>
              <figure className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card">
                <MomentArt from={moment.from} to={moment.to} note={moment.note} />
                <figcaption className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-xl border border-white/30 bg-ink/45 px-4 py-3 backdrop-blur-md">
                  <span className="text-sm font-semibold text-white">{moment.title}</span>
                  <span className="shrink-0 rounded-md bg-white/90 px-2.5 py-1 text-xs font-semibold text-ink">
                    {moment.tag}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
