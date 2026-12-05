import Reveal from './Reveal.jsx';

/**
 * Consistent section header: eyebrow pill, title and description.
 */
export default function SectionHeading({ eyebrow, title, description, dark = false }) {
  return (
    <Reveal className="flex flex-col items-center gap-4 text-center">
      <span
        className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] ${
          dark ? 'bg-white/10 text-lagoon-soft' : 'bg-lagoon/15 text-ink'
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem] ${
          dark ? 'text-mist' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`max-w-2xl text-base leading-relaxed sm:text-lg ${
            dark ? 'text-mist/75' : 'text-ink/70'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
