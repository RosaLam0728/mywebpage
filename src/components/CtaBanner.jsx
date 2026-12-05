import Button from './Button.jsx';
import Reveal from './Reveal.jsx';
import { YoutubeIcon } from './Icons.jsx';
import { YT_URL } from '../data.js';

export default function CtaBanner() {
  return (
    <section aria-labelledby="cta-title" className="px-3 py-20 sm:px-5 sm:py-24">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-gray-200 bg-[#F7F8FA] px-6 py-16 text-center sm:px-12 sm:py-20">
        {/* Dot-grid texture + soft blue glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,#D8DBE0_1px,transparent_1px)] [background-size:18px_18px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"
        />

        <div className="relative">
          <h2
            id="cta-title"
            className="font-heading text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
          >
            準備好讓聖樂豐富你的人生了嗎？
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-gray-500 sm:text-lg">
            報名一堂體驗課，讓你的歌聲成為最美的獻上。名額有限，每班只取 6 人。
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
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
              YouTube 頻道
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
