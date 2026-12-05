// Polymorphic button: renders an <a> when `href` is given, otherwise a <button>.

const VARIANTS = {
  primary:
    'bg-lagoon text-ink shadow-soft hover:-translate-y-0.5 hover:bg-lagoon-dark active:translate-y-0',
  outline:
    'border-2 border-ink/15 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-mist',
  'outline-light':
    'border-2 border-white/40 bg-transparent text-mist hover:border-mist hover:bg-mist hover:text-ink',
};

const SIZES = {
  sm: 'px-5 py-2 text-sm',
  md: 'px-7 py-3 text-sm sm:text-base',
  lg: 'px-8 py-3.5 text-base sm:text-lg',
};

export default function Button({
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}) {
  const Tag = href ? 'a' : 'button';
  return (
    <Tag
      {...(href ? { href } : { type: 'button' })}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-heading font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon focus-visible:ring-offset-2 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
