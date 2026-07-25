import { cn } from '@/lib/utils';

interface SectionProps {
  label?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  variant?: 'default' | 'alt' | 'dark';
  id?: string;
  className?: string;
}

const variantClasses = {
  default: 'bg-white',
  alt: 'bg-gray-50',
  dark: 'bg-navy text-white',
};

export default function Section({
  label,
  title,
  subtitle,
  children,
  variant = 'default',
  id,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn('section-padding', variantClasses[variant], className)}
    >
      <div className="container mx-auto px-4">
        {label && (
          <span
            className={cn(
              'inline-block text-xs font-bold uppercase tracking-widest mb-3',
              variant === 'dark' ? 'text-orange-400' : 'text-orange-500'
            )}
          >
            {label}
          </span>
        )}
        <div className="w-14 h-0.5 bg-orange-500 rounded mb-6" />
        <h2
          className={cn(
            'font-display text-3xl md:text-4xl font-bold mb-4',
            variant === 'dark' ? 'text-white' : 'text-navy'
          )}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={cn(
              'text-lg max-w-2xl mb-12',
              variant === 'dark' ? 'text-white/50' : 'text-gray-500'
            )}
          >
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
