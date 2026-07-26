'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Menu, X, ChevronDown } from 'lucide-react';
import { mainNav } from '@/data/navigation';
import { cn } from '@/lib/utils';
import MobileMenu from './MobileMenu';

export default function Header() {
  const t = useTranslations();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-navy/95 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-18">
          {/* Logo */}
          <Link
            href="/"
            className="font-display text-2xl font-bold text-white no-underline"
          >
            YILON<span className="text-orange-500">.</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {mainNav.map((item) => (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => item.children && setOpenDropdown(item.href)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    'text-sm font-medium transition-colors py-2',
                    pathname === item.href ||
                      (item.href !== '/' && pathname.startsWith(item.href + '/'))
                      ? 'text-white'
                      : 'text-white/60 hover:text-white'
                  )}
                >
                  <span className="flex items-center gap-1">
                    {t(item.labelKey)}
                    {item.children && <ChevronDown className="w-3 h-3" />}
                  </span>
                </Link>
                {item.children && openDropdown === item.href && (
                  <div className="absolute top-full left-0 mt-1 py-2 w-64 bg-navy-light rounded-lg border border-white/10 shadow-xl">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                      >
                        {t(child.labelKey)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:block">
            <Link
              href="/kontakty"
              className="inline-flex items-center px-4 py-2 text-sm font-semibold rounded-md bg-orange-500 text-white hover:bg-orange-600 transition-colors"
            >
              {t('nav.requestQuote')}
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden p-2 text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Меню"
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      </header>
      {/* Rendered outside <header>: its backdrop-filter would otherwise
          become the containing block for this fixed-position overlay */}
      <MobileMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
