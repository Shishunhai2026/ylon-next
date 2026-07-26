import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import ComparisonTable from '@/components/ui/ComparisonTable';
import CTASection from '@/components/ui/CTASection';
import { products } from '@/data/products';

export const metadata: Metadata = {
  title: 'Продукция — герметичные молнии YILON',
  description:
    'Полный каталог герметичных и водонепроницаемых молний YILON: PLASTICPROOF, METALPROOF, EASYPROOF, промышленные и огнестойкие застёжки. Доставка в Россию и СНГ.',
};

const comparisonHeaders = ['Характеристика', ...products.map((p) => p.name)];
const comparisonRows = [
  { label: 'Тип зубьев', values: products.map((p) => p.specs[0]?.value || '—') },
  { label: 'Покрытие', values: products.map((p) => p.specs[1]?.value || '—') },
  {
    label: 'Герметичность',
    values: products.map((p) => p.specs[2]?.value || '—'),
  },
  { label: 'Прочность', values: products.map((p) => p.specs[3]?.value || '—') },
  { label: 'Диапазон t°', values: products.map((p) => p.specs[4]?.value || '—') },
  { label: 'MOQ', values: products.map((p) => p.specs[7]?.value || '—') },
];

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Главная', path: '/' },
          { name: 'Продукция', path: '/produktsiya' },
        ]}
      />
      <Breadcrumbs
        items={[{ label: 'Главная', href: '/' }, { label: 'Продукция' }]}
      />
      <Section
        label="Каталог"
        title="Продукция YILON"
        subtitle="Пять серий герметичных и специальных молний для любых отраслей"
        className="!pt-8"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {products.map((p) => (
            <Card
              key={p.slug}
              image={p.images[0]}
              imageAlt={p.nameRu}
              title={`${p.name} — ${p.nameRu}`}
              description={p.heroDescription}
              href={`/produktsiya/${p.slug}`}
            />
          ))}
        </div>
      </Section>
      <Section title="Сравнение продуктовых линеек" variant="alt">
        <ComparisonTable headers={comparisonHeaders} rows={comparisonRows} />
        <p className="text-center text-gray-400 text-sm mt-6">
          Не знаете какую серию выбрать?{' '}
          <a href="/kontakty" className="text-orange-500 hover:underline">
            Свяжитесь с нами
          </a>{' '}
          — поможем подобрать.
        </p>
      </Section>
      <CTASection
        title="Готовы сделать заказ?"
        description="Запросите коммерческое предложение или бесплатные образцы для тестирования."
        primaryLabel="Получить КП"
        primaryHref="/kontakty"
        secondaryLabel="Запросить образцы"
        secondaryHref="/kontakty"
      />
    </>
  );
}
