'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FAQItem {
  q: string;
  a: string;
}

interface FAQProps {
  items: FAQItem[];
}

export default function FAQ({ items }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3" itemScope itemType="https://schema.org/FAQPage">
      {items.map((item, i) => (
        <div
          key={i}
          className="border border-gray-200 rounded-lg overflow-hidden"
          itemScope
          itemProp="mainEntity"
          itemType="https://schema.org/Question"
        >
          <button
            className="w-full flex items-center justify-between p-5 text-left font-semibold text-navy hover:bg-gray-50 transition-colors"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          >
            <span itemProp="name">{item.q}</span>
            <ChevronDown
              className={cn(
                'w-5 h-5 transition-transform duration-300 flex-shrink-0 ml-4',
                openIndex === i && 'rotate-180'
              )}
            />
          </button>
          <div
            className={cn(
              'px-5 overflow-hidden transition-all duration-300',
              openIndex === i ? 'pb-5 max-h-96' : 'max-h-0'
            )}
            itemScope
            itemProp="acceptedAnswer"
            itemType="https://schema.org/Answer"
          >
            <p className="text-gray-500 leading-relaxed" itemProp="text">
              {item.a}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
