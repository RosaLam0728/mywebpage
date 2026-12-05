import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';

const TEAM = [
  {
    name: 'Vivian Chow',
    zh: '周穎琪',
    role: '創辦人 · 聖樂總監',
    bio: '20 年詩班指揮與教學經驗，相信每個人都值得以歌聲獻上。',
    initials: 'VC',
    avatar: 'bg-gradient-to-br from-lagoon to-lagoon-dark text-ink',
  },
  {
    name: 'Marcus Lam',
    zh: '林皓文',
    role: '敬拜獻唱導師',
    bio: '資深敬拜團領唱，專教台風、麥克風技巧與情感表達。',
    initials: 'ML',
    avatar: 'bg-gradient-to-br from-sand to-sand-dark text-mist',
  },
  {
    name: 'Aria Ng',
    zh: '吳樂然',
    role: '兒童詩歌指導',
    bio: '以遊戲與詩歌啟發孩子，讓小朋友真心愛上獻唱。',
    initials: 'AN',
    avatar: 'bg-gradient-to-br from-lagoon-soft to-sand text-ink',
  },
  {
    name: 'Leo Wong',
    zh: '黃以恆',
    role: '教會司琴 · 音樂製作',
    bio: '由司琴到編曲，讓每個聲音都有最好的支撐。',
    initials: 'LW',
    avatar: 'bg-gradient-to-br from-ink to-lagoon-dark text-mist',
  },
];

export default function Team() {
  return (
    <section id="team" className="scroll-mt-24 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Our Team · 團隊"
          title="與你同行音樂路的導師"
          description="「To help people love music and learn music.」我們的使命，由一支熱愛教學的導師團隊一步步實踐。"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((member, index) => (
            <Reveal key={member.name} delay={index * 100} className="h-full">
              <article className="flex h-full flex-col items-center rounded-4xl border border-ink/5 bg-white p-8 text-center shadow-soft transition-all duration-300 hover:-translate-y-1.5">
                <span
                  aria-hidden="true"
                  className={`flex h-24 w-24 items-center justify-center rounded-full font-heading text-2xl font-bold ${member.avatar}`}
                >
                  {member.initials}
                </span>
                <h3 className="mt-5 font-heading text-lg font-bold text-ink">
                  {member.zh}
                  <span className="ml-1.5 text-sm font-semibold text-ink/50">{member.name}</span>
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-lagoon-dark">
                  {member.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{member.bio}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
