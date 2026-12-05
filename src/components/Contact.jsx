import { useState } from 'react';
import Button from './Button.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { MailIcon, MapPinIcon, ClockIcon, YoutubeIcon, CheckIcon } from './Icons.jsx';
import { YT_URL } from '../data.js';

const COURSE_OPTIONS = [
  '體驗課程（HK$500 / 單堂）',
  '聲樂根基 Vocal Foundations',
  '敬拜獻唱 Worship Leading',
  '詩班合唱 Choir & Ensemble',
  '進階私人課程 Premium',
];

const CONTACT_ROWS = [
  { icon: MailIcon, label: '電郵', value: 'hello@gism.hk', href: 'mailto:hello@gism.hk' },
  { icon: MapPinIcon, label: '地址', value: '九龍塘創新中心 12 樓 1201 室' },
  { icon: ClockIcon, label: '開放時間', value: '逢星期二至日 10:00 – 20:00' },
];

const INITIAL_FORM = { name: '', email: '', course: COURSE_OPTIONS[0], message: '' };

const fieldClasses =
  'mt-1.5 w-full rounded-2xl border border-ink/10 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/35 transition duration-200 focus:border-lagoon focus:outline-none focus:ring-2 focus:ring-lagoon/40';

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const update = (field) => (event) =>
    setForm((prev) => ({ ...prev, [field]: event.target.value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setSubmitted(false);
  };

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden bg-sand-light py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-24 h-80 w-80 rounded-full bg-lagoon/20 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-sand/40 blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Registration · 報名"
          title="預約你的第一課"
          description="填寫下方表格，我們會於 1–2 個工作天內聯絡你，安排體驗課時間或解答課程疑問。"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {/* Contact info */}
          <Reveal>
            <div className="flex h-full flex-col rounded-4xl bg-ink p-8 text-mist shadow-soft sm:p-10">
              <h3 className="font-heading text-xl font-bold">聯絡我們</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist/70">
                有疑問想先聊聊？歡迎電郵或親臨教室 — 我們很樂意為你規劃最合適的聖樂學習路線。
              </p>

              <ul className="mt-8 space-y-5">
                {CONTACT_ROWS.map((row) => {
                  const Icon = row.icon;
                  const content = (
                    <>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-lagoon-soft">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-mist/50">
                          {row.label}
                        </span>
                        <span className="mt-0.5 block text-sm font-semibold text-mist">
                          {row.value}
                        </span>
                      </span>
                    </>
                  );
                  return (
                    <li key={row.label}>
                      {row.href ? (
                        <a
                          href={row.href}
                          className="flex items-center gap-4 transition-colors hover:text-lagoon-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon"
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="flex items-center gap-4">{content}</div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-10 border-t border-white/10 pt-8">
                <p className="text-sm leading-relaxed text-mist/70">
                  “To help people love music and learn music.”
                  <br />
                  愛上聖樂的你，值得更好的歌聲。
                </p>
                <Button
                  href={YT_URL}
                  variant="outline-light"
                  className="mt-6"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <YoutubeIcon className="h-5 w-5" />
                  到 YouTube 認識 GISM
                </Button>
              </div>
            </div>
          </Reveal>

          {/* Registration form */}
          <Reveal delay={120}>
            <div
              aria-live="polite"
              className="rounded-4xl border border-ink/5 bg-white/80 p-6 shadow-soft backdrop-blur-md sm:p-8"
            >
              {submitted ? (
                <div className="flex h-full min-h-[24rem] flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-lagoon/20 text-ink">
                    <CheckIcon className="h-8 w-8" />
                  </span>
                  <h3 className="mt-6 font-heading text-2xl font-bold text-ink">報名成功！</h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/65">
                    {form.name || '同學'}，我們已收到你的申請，會於 1–2
                    個工作天內以電郵聯絡你，安排體驗課時間。
                  </p>
                  <Button variant="outline" className="mt-8" onClick={resetForm}>
                    填寫另一份表格
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate={false}>
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading text-xl font-bold text-ink">報名表格</h3>
                    <span className="text-xs text-ink/45">標有 * 為必填</span>
                  </div>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-ink">
                        姓名 <span className="text-lagoon-dark">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="你的稱呼"
                        value={form.name}
                        onChange={update('name')}
                        className={fieldClasses}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-ink">
                        電郵 <span className="text-lagoon-dark">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={update('email')}
                        className={fieldClasses}
                      />
                    </div>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="course" className="block text-sm font-semibold text-ink">
                      有興趣的課程 <span className="text-lagoon-dark">*</span>
                    </label>
                    <select
                      id="course"
                      name="course"
                      required
                      value={form.course}
                      onChange={update('course')}
                      className={fieldClasses}
                    >
                      {COURSE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="message" className="block text-sm font-semibold text-ink">
                      想告訴我們的事
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="例如：你的音樂目標、可上課的時間…"
                      value={form.message}
                      onChange={update('message')}
                      className={`${fieldClasses} resize-none`}
                    />
                  </div>

                  <Button type="submit" size="lg" className="mt-6 w-full">
                    立即報名
                  </Button>
                  <p className="mt-3 text-center text-xs text-ink/45">
                    提交即表示同意我們以電郵與你聯絡課程事宜。
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
