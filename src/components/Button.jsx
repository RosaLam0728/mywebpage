// Polymorphic button: renders an <a> when `href` is given, otherwise a <button>.
// ChronoTask-style: solid blue rectangle with moderate radius (not a full pill).

const VARIANTS = {
  primary:
    'bg-brand text-white shadow-soft hover:-translate-y-0.5 hover:bg-brand-dark active:translate-y-0',
  outline:
    'border border-gray-300 bg-white text-ink hover:border-ink hover:bg-gray-50',
  'outline-light':
    'border border-white/30 bg-transparent text-white hover:bg-white hover:text-ink',
};

const SIZES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm sm:text-base',
  lg: 'px-7 py-3.5 text-base',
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
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-heading font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
