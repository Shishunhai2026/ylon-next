import { setRequestLocale } from 'next-intl/server';
import Hero from '@/components/sections/Hero';
import TrustBar from '@/components/layout/TrustBar';
import ProductsGrid from '@/components/sections/ProductsGrid';
import Advantages from '@/components/sections/Advantages';
import Applications from '@/components/sections/Applications';
import Stats from '@/components/ui/Stats';
import CTASection from '@/components/ui/CTASection';
import { products } from '@/data/products';
import { applications } from '@/data/applications';
import { companyInfo } from '@/data/company';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <TrustBar />
      <ProductsGrid products={products} />
      <Advantages />
      <Applications applications={applications} />
      <Stats items={companyInfo.stats} />
      <CTASection
        title="Готовы обсудить ваш проект?"
        description="Отправьте запрос — мы подготовим техническое предложение и рассчитаем стоимость в течение 24 часов. Возможна отправка образцов для тестирования."
        primaryLabel="Связаться с нами"
        primaryHref="/kontakty"
        secondaryLabel="Скачать каталог PDF"
        secondaryHref="#"
      />
    </>
  );
}
