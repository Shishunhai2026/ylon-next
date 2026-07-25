import { cn } from '@/lib/utils';

interface Stat {
  value: string;
  label: string;
}

interface StatsProps {
  items: Stat[];
  className?: string;
}

export default function Stats({ items, className }: StatsProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-2 md:grid-cols-4 gap-6 section-padding container mx-auto px-4',
        className
      )}
    >
      {items.map((stat, i) => (
        <div
          key={i}
          className="text-center p-6 animate-fade-in-up"
          style={{ animationDelay: `${i * 0.1}s` }}
        >
          <div className="font-display text-4xl font-extrabold text-gradient-orange mb-1">
            {stat.value}
          </div>
          <div className="text-gray-500 text-sm font-medium">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
