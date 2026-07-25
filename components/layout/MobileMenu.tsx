'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { mainNav } from '@/data/navigation';
import { cn } from '@/lib/utils';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const t = useTranslations();

  return (
    <div
      className={cn(
        'fixed inset-0 z-40 lg:hidden transition-opacity duration-300',
        isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
      )}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Panel */}
      <div
        className={cn(
          'absolute top-0 right-0 h-full w-72 bg-navy border-l border-white/10 pt-20 px-6 overflow-y-auto transition-transform duration-300',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <nav className="flex flex-col gap-2">
          {mainNav.map((item) => (
            <div key={item.href}>
              <Link
                href={item.href}
                onClick={onClose}
                className="block py-3 text-white/80 hover:text-white text-lg font-medium transition-colors"
              >
                {t(item.labelKey)}
              </Link>
              {item.children && (
                <div className="ml-4 border-l border-white/10 pl-4 space-y-1">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={onClose}
                      className="block py-2 text-white/50 hover:text-white text-sm transition-colors"
                    >
                      {t(child.labelKey)}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="mt-4 pt-4 border-t border-white/10">
            <Link
              href="/kontakty"
              onClick={onClose}
              className="block w-full text-center px-4 py-3 font-semibold rounded-md bg-orange-500 text-white hover:bg-orange-600 transition-colors"
            >
              {t('nav.requestQuote')}
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
