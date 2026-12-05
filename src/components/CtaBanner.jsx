import Button from './Button.jsx';
import Reveal from './Reveal.jsx';
import { YoutubeIcon } from './Icons.jsx';
import { YT_URL } from '../data.js';

export default function CtaBanner() {
  return (
    <section aria-labelledby="cta-title" className="px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-4xl bg-ink px-6 py-16 text-center text-mist sm:px-12 sm:py-20">
        {/* Organic background shapes */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-lagoon/25 blur-3xl" />
          <div className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-sand/20 blur-3xl" />
        </div>

        <div className="relative">
          <h2 id="cta-title" className="font-heading text-3xl font-bold leading-tight sm:text-4xl">
            準備好讓聖樂豐富你的人生了嗎？
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-mist/70 sm:text-lg">
            報名一堂體驗課，讓你的歌聲成為最美的獻上。名額有限，每班只取 6 人。
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button href="#contact" size="lg">
              立即報名
            </Button>
            <Button
              href={YT_URL}
              variant="outline-light"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              <YoutubeIcon className="h-5 w-5" />
              YouTube 頻道
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
