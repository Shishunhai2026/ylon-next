import Link from 'next/link';
import { cn } from '@/lib/utils';

interface CardProps {
  image?: string;
  imageAlt?: string;
  title: string;
  description: string;
  href?: string;
  linkLabel?: string;
  className?: string;
}

export default function Card({
  image,
  imageAlt,
  title,
  description,
  href,
  linkLabel = 'Подробнее →',
  className,
}: CardProps) {
  return (
    <article
      className={cn(
        'group bg-white rounded-xl overflow-hidden border border-gray-200 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-orange-400',
        className
      )}
    >
      {image && (
        <div className="aspect-video bg-gray-100 flex items-center justify-center overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt={imageAlt || title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}
      <div className="p-5">
        <h3 className="font-display font-bold text-lg mb-2 text-navy">
          {href ? (
            <Link
              href={href}
              className="hover:text-orange-500 transition-colors"
            >
              {title}
            </Link>
          ) : (
            title
          )}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-4">
          {description}
        </p>
        {href && (
          <Link
            href={href}
            className="text-orange-500 font-semibold text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all"
          >
            {linkLabel}
          </Link>
        )}
      </div>
    </article>
  );
}
