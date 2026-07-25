import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface Crumb {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: Crumb[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Хлебные крошки" className="py-4">
      <div className="container mx-auto px-4">
        <ol
          className="flex items-center gap-2 text-sm text-gray-400 flex-wrap"
          itemScope
          itemType="https://schema.org/BreadcrumbList"
        >
          {items.map((item, i) => (
            <li
              key={i}
              className="flex items-center gap-2"
              itemProp="itemListElement"
              itemScope
              itemType="https://schema.org/ListItem"
            >
              {item.href ? (
                <Link
                  href={item.href}
                  className="hover:text-orange-500 transition-colors"
                  itemProp="item"
                >
                  <span itemProp="name">{item.label}</span>
                </Link>
              ) : (
                <span className="text-gray-600" itemProp="name">
                  {item.label}
                </span>
              )}
              <meta itemProp="position" content={String(i + 1)} />
              {i < items.length - 1 && <ChevronRight className="w-3 h-3" />}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
