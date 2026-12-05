import Reveal from './Reveal.jsx';

/**
 * Consistent section header, ChronoTask-style: small blue eyebrow,
 * large light-weight title and muted description.
 */
export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <Reveal className="flex flex-col items-center gap-3 text-center">
      <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand">
        {eyebrow}
      </span>
      <h2 className="font-heading text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-gray-500 sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}
