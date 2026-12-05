import { useInView } from '../hooks/useInView.js';

/**
 * Scroll-reveal wrapper: children fade and rise into place the first
 * time they enter the viewport. Honors reduced-motion preferences.
 */
export default function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const [ref, inView] = useInView(0.15);

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
