import { useInView } from '../hooks/useInView.js';
import useCountUp from '../hooks/useCountUp.js';

const STATS = [
  { value: 1200, suffix: '+', zh: '快樂學員', en: 'Happy students' },
  { value: 15, suffix: '+', zh: '專業導師', en: 'Professional coaches' },
  { value: 60, suffix: '+', zh: '年度活動場次', en: 'Events each year' },
  { value: 98, suffix: '%', zh: '學員滿意度', en: 'Satisfaction rate' },
];

function StatItem({ value, suffix, zh, en, started, delay }) {
  const current = useCountUp(value, started);

  return (
    <div
      style={{ transitionDelay: `${delay}ms` }}
      className={`rounded-3xl border border-ink/5 bg-white/85 p-6 text-center shadow-soft backdrop-blur-md transition-all duration-700 ${
        started ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      <p className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">
        {current.toLocaleString()}
        <span className="text-ink/60">{suffix}</span>
      </p>
      <p className="mt-1 text-sm font-semibold text-ink/70">{zh}</p>
      <p className="text-xs text-ink/45">{en}</p>
    </div>
  );
}

export default function Stats() {
  const [ref, inView] = useInView(0.3);

  return (
    <section
      aria-label="教學成果數據"
      ref={ref}
      className="relative z-10 -mt-16 px-5 sm:px-8 lg:-mt-20 lg:px-12"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map((stat, index) => (
          <StatItem key={stat.zh} started={inView} delay={index * 100} {...stat} />
        ))}
      </div>
    </section>
  );
}
