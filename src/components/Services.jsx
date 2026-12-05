import Button from './Button.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { MusicNoteIcon, MicIcon, UsersIcon, CheckIcon } from './Icons.jsx';

const COURSES = [
  {
    icon: MusicNoteIcon,
    zh: '聲樂根基',
    en: 'Vocal Foundations',
    desc: '由呼吸、音準與節奏開始，建立正確的發聲習慣，讓獻唱由自然變成自在。',
    points: ['腹式呼吸與發聲練習', '音準與節奏訓練', '基礎樂理與讀譜'],
  },
  {
    icon: MicIcon,
    zh: '敬拜獻唱',
    en: 'Worship Leading',
    featured: true,
    desc: '克服怯場，學習麥克風技巧、台風與情感表達，以詩歌帶領會眾同心頌讚。',
    points: ['敬拜帶領的台風', '麥克風運用技巧', '詩歌選曲與情感詮釋'],
  },
  {
    icon: UsersIcon,
    zh: '詩班合唱',
    en: 'Choir & Ensemble',
    desc: '為教會詩班與節期獻唱作全面準備，由和聲訓練到正式獻唱，導師全程陪伴。',
    points: ['和聲與合唱技巧', '詩班分部排練指導', '聖誕與復活節獻唱準備'],
  },
];

export default function Services() {
  return (
    <section id="courses" className="scroll-mt-24 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Sacred Music Courses · 課程"
          title="找到屬於你的聖樂課程"
          description="無論你是第一次認真開口獻唱，還是想在詩班中事奉，GISM 的聖樂課程都會按你的程度與目標量身安排。"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {COURSES.map((course, index) => {
            const Icon = course.icon;
            return (
              <Reveal key={course.zh} delay={index * 120} className="h-full">
                <article
                  className={`relative flex h-full flex-col rounded-4xl border p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft ${
                    course.featured
                      ? 'border-transparent bg-ink text-mist shadow-soft'
                      : 'border-ink/5 bg-white'
                  }`}
                >
                  {course.featured && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-lagoon px-4 py-1 text-xs font-bold text-ink shadow-soft">
                      最受歡迎
                    </span>
                  )}

                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                      course.featured ? 'bg-lagoon/15 text-lagoon' : 'bg-ink/5 text-ink'
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>

                  <h3 className="mt-5 font-heading text-xl font-bold">
                    {course.zh}
                    <span
                      className={`ml-2 align-middle text-xs font-semibold uppercase tracking-[0.18em] ${
                        course.featured ? 'text-lagoon-soft' : 'text-ink/45'
                      }`}
                    >
                      {course.en}
                    </span>
                  </h3>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      course.featured ? 'text-mist/75' : 'text-ink/65'
                    }`}
                  >
                    {course.desc}
                  </p>

                  <ul className="mt-5 flex-1 space-y-2.5">
                    {course.points.map((point) => (
                      <li
                        key={point}
                        className={`flex items-start gap-2.5 text-sm ${
                          course.featured ? 'text-mist/85' : 'text-ink/75'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            course.featured ? 'bg-lagoon/20 text-lagoon' : 'bg-lagoon/15 text-ink'
                          }`}
                        >
                          <CheckIcon className="h-3 w-3" />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  <Button
                    href="#contact"
                    variant={course.featured ? 'primary' : 'outline'}
                    className="mt-7 w-full"
                  >
                    立即報名
                  </Button>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
