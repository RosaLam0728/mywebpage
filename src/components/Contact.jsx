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
  'mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-ink placeholder:text-gray-400 transition duration-200 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25';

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
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-24 h-80 w-80 rounded-full bg-brand/10 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-gray-300/40 blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Registration · 報名"
          title="預約你的第一課"
          description="填寫下方表格，我們會於 1–2 個工作天內聯絡你，安排體驗課時間或解答課程疑問。"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
          {/* Contact info */}
          <Reveal>
            <div className="flex h-full flex-col rounded-2xl border border-gray-200 bg-[#F7F8FA] p-8 shadow-card sm:p-10">
              <h3 className="font-heading text-xl font-medium tracking-tight text-ink">聯絡我們</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-500">
                有疑問想先聊聊？歡迎電郵或親臨教室 — 我們很樂意為你規劃最合適的聖樂學習路線。
              </p>

              <ul className="mt-8 space-y-5">
                {CONTACT_ROWS.map((row) => {
                  const Icon = row.icon;
                  const content = (
                    <>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white text-brand shadow-card">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-gray-400">
                          {row.label}
                        </span>
                        <span className="mt-0.5 block text-sm font-semibold text-ink">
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
                          className="flex items-center gap-4 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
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

              <div className="mt-10 border-t border-gray-200 pt-8">
                <p className="text-sm leading-relaxed text-gray-500">
                  “To help people love music and learn music.”
                  <br />
                  <span className="font-semibold text-ink">愛上聖樂的你，值得更好的歌聲。</span>
                </p>
                <Button
                  href={YT_URL}
                  variant="outline"
                  className="mt-6"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <YoutubeIcon className="h-5 w-5 text-brand" />
                  到 YouTube 認識 GISM
                </Button>
              </div>
            </div>
          </Reveal>

          {/* Registration form */}
          <Reveal delay={120}>
            <div
              aria-live="polite"
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-soft sm:p-8"
            >
              {submitted ? (
                <div className="flex h-full min-h-[24rem] flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-white">
                    <CheckIcon className="h-8 w-8" />
                  </span>
                  <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-ink">
                    報名成功！
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-500">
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
                    <h3 className="font-heading text-xl font-medium tracking-tight text-ink">
                      報名表格
                    </h3>
                    <span className="text-xs text-gray-400">標有 * 為必填</span>
                  </div>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-ink">
                        姓名 <span className="text-brand">*</span>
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
                        電郵 <span className="text-brand">*</span>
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
                      有興趣的課程 <span className="text-brand">*</span>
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
                  <p className="mt-3 text-center text-xs text-gray-400">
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
