import type { Metadata } from 'next';
import { Manrope, Unbounded } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { LOCALES, SITE_CONFIG } from '@/lib/constants';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import '../globals.css';

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin', 'cyrillic'],
});

const unbounded = Unbounded({
  variable: '--font-unbounded',
  subsets: ['latin', 'cyrillic'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: 'Герметичные молнии от производителя | SZIP',
    template: '%s | SZIP',
  },
  description:
    'Профессиональные газонепроницаемые и водонепроницаемые застёжки-молнии для гидрокостюмов, военного снаряжения, туристической экипировки и промышленного применения. Надёжная альтернатива YKK и TIZIP.',
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!LOCALES.includes(locale as (typeof LOCALES)[number])) notFound();
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${manrope.variable} ${unbounded.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white font-sans text-slate-800">
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main className="flex-1 pt-18">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
