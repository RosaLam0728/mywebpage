import Button from './Button.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { CheckIcon } from './Icons.jsx';

const PLANS = [
  {
    name: '體驗課程',
    en: 'Trial',
    price: 'HK$500',
    unit: '/ 單堂',
    desc: '首次體驗，費用可全數抵扣正規課程學費。',
    features: ['45 分鐘一對一聲樂評估', '發聲與音準測試', '個人學習建議報告'],
  },
  {
    name: '常規課程',
    en: 'Standard',
    price: 'HK$1,680',
    unit: '/ 月',
    desc: '最受學員歡迎的選擇，穩定進步。',
    featured: true,
    features: [
      '每週 1 班小組課（共 4 堂）',
      '每班最多 6 人，保證練習時間',
      '月末學員獻唱會',
      '詩歌練習材料與伴奏音檔',
    ],
  },
  {
    name: '進階課程',
    en: 'Premium',
    price: 'HK$3,200',
    unit: '/ 月',
    desc: '為考試、比賽與演出目標而設。',
    features: [
      '每週私人聲樂課（共 4 堂）',
      '個人化詩歌選曲與訓練計劃',
      '詩歌錄音室錄音體驗',
      '優先節期獻唱名額',
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Pricing · 學費"
          title="簡單透明的收費"
          description="由單堂體驗到個人化訓練，按你的節奏選擇；所有方案均可在報名前預約免費 15 分鐘諮詢。"
        />

        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
          {PLANS.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 120} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-2xl border bg-white p-8 transition-all duration-300 hover:-translate-y-1.5 ${
                  plan.featured
                    ? 'border-brand shadow-soft ring-2 ring-brand'
                    : 'border-gray-200 shadow-card'
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-3.5 py-1 text-xs font-bold text-white shadow-soft">
                    最多學員選擇
                  </span>
                )}

                <h3 className="font-heading text-lg font-medium tracking-tight text-ink">
                  {plan.name}
                  <span className="ml-2 align-middle text-xs font-semibold uppercase tracking-[0.18em] text-gray-400">
                    {plan.en}
                  </span>
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-gray-500">{plan.desc}</p>

                <p className="mt-5 font-heading">
                  <span className="text-4xl font-medium tracking-tight text-ink">{plan.price}</span>
                  <span className="ml-1.5 text-sm font-semibold text-gray-400">{plan.unit}</span>
                </p>

                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-gray-600">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  href="#contact"
                  variant={plan.featured ? 'primary' : 'outline'}
                  className="mt-8 w-full"
                >
                  立即報名
                </Button>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-8 text-center text-sm text-gray-400">
            所有新學員均可預約免費 15 分鐘諮詢 · 課堂可於 7 天前免費改期
          </p>
        </Reveal>
      </div>
    </section>
  );
}
