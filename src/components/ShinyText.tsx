import { useReducedMotion } from 'framer-motion';

interface ShinyTextProps {
  text: string;
  className?: string;
  disabled?: boolean;
}

export function ShinyText({
  text,
  className = '',
  disabled = false,
}: ShinyTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const isStatic = disabled || Boolean(prefersReducedMotion);

  return (
    <span
      className={`shiny-text ${isStatic ? 'shiny-text--paused' : ''} ${className}`.trim()}
    >
      {text}
    </span>
  );
}
