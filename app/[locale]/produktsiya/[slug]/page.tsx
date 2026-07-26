import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import ProductHero from '@/components/sections/ProductHero';
import ProductFeatures from '@/components/sections/ProductFeatures';
import ProductSpecs from '@/components/sections/ProductSpecs';
import FAQ from '@/components/ui/FAQ';
import CTASection from '@/components/ui/CTASection';
import ComparisonTable from '@/components/ui/ComparisonTable';
import Section from '@/components/ui/Section';
import { getProduct, getSpecValue, products } from '@/data/products';
import { LOCALES } from '@/lib/constants';

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    products.map((product) => ({ locale, slug: product.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};

  return {
    title: `${product.name} — ${product.nameRu} | купить у производителя`,
    description: product.heroDescription,
    keywords: `${product.nameRu}, ${product.name}, герметичная молния купить, застёжка-молния оптом, YILON`,
  };
}

export default async function ProductPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const product = getProduct(slug);
  if (!product) notFound();

  const allProducts = products.filter((p) => p.slug !== slug);

  const specRow = (label: string, ...labelParts: string[]) => ({
    label,
    values: [
      getSpecValue(product, ...labelParts),
      ...allProducts.map((p) => getSpecValue(p, ...labelParts)),
    ],
  });

  const comparisonRows = [
    specRow('Тип зубьев', 'Тип зубьев'),
    specRow('Покрытие тесьмы', 'Покрытие', 'Тесьма'),
    specRow(
      'Герметичность / защита',
      'Герметичность',
      'Влагозащита',
      'Защита проёма',
      'Горение'
    ),
    specRow('Прочность на разрыв', 'Прочность'),
  ];

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Главная', path: '/' },
          { name: 'Продукция', path: '/produktsiya' },
          { name: product.name, path: `/produktsiya/${product.slug}` },
        ]}
      />
      <Breadcrumbs
        items={[
          { label: 'Главная', href: '/' },
          { label: 'Продукция', href: '/produktsiya' },
          { label: product.name },
        ]}
      />
      <ProductHero
        name={product.name}
        nameRu={product.nameRu}
        description={product.heroDescription}
        image={product.images[0]}
      />
      <ProductFeatures features={product.features} />
      <ProductSpecs specs={product.specs} />
      <Section title="Сравнение с другими сериями" variant="alt">
        <ComparisonTable
          headers={[
            'Характеристика',
            product.name,
            ...allProducts.map((p) => p.name),
          ]}
          rows={comparisonRows}
        />
      </Section>
      <Section title="Часто задаваемые вопросы" variant="default">
        <div className="max-w-3xl">
          <FAQ items={product.faqs} />
        </div>
      </Section>
      <CTASection
        title={`Нужна серия ${product.name}?`}
        description="Запросите техническое предложение и образцы — подберём конфигурацию под вашу задачу и рассчитаем стоимость за 24 часа."
        primaryLabel="Запросить КП"
        primaryHref="/kontakty"
        secondaryLabel="Получить образцы"
        secondaryHref="/kontakty"
      />
    </>
  );
}
