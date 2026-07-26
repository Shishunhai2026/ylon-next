import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import ComparisonTable from '@/components/ui/ComparisonTable';
import CTASection from '@/components/ui/CTASection';
import { products, getSpecValue } from '@/data/products';

export const metadata: Metadata = {
  title: 'Герметичные молнии — каталог YILON: PLASTICPROOF, METALPROOF, EASYPROOF',
  description:
    'Каталог герметичных и влагозащитных застёжек-молний YILON: серии PLASTICPROOF, METALPROOF, EASYPROOF, молнии для скоростных ворот и огнестойкие. Сравнение характеристик, доставка в Россию и СНГ.',
};

const comparisonHeaders = ['Характеристика', ...products.map((p) => p.name)];
const comparisonRows = [
  {
    label: 'Тип зубьев',
    values: products.map((p) => getSpecValue(p, 'Тип зубьев')),
  },
  {
    label: 'Покрытие тесьмы',
    values: products.map((p) => getSpecValue(p, 'Покрытие', 'Тесьма')),
  },
  {
    label: 'Герметичность / защита',
    values: products.map((p) =>
      getSpecValue(p, 'Герметичность', 'Влагозащита', 'Защита проёма', 'Горение')
    ),
  },
  {
    label: 'Прочность на разрыв',
    values: products.map((p) => getSpecValue(p, 'Прочность')),
  },
  {
    label: 'Рабочая температура',
    values: products.map((p) => getSpecValue(p, 'Рабочая температура')),
  },
  {
    label: 'Минимальный заказ',
    values: products.map((p) => getSpecValue(p, 'MOQ')),
  },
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
        title="Герметичные молнии YILON"
        subtitle="Пять серий застёжек-молний: от влагозащитных для одежды до газонепроницаемых для гидрокостюмов и костюмов РХБЗ"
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
      <Section title="Сравнение серий" variant="alt">
        <ComparisonTable headers={comparisonHeaders} rows={comparisonRows} />
        <p className="text-center text-gray-400 text-sm mt-6">
          Не уверены, какая серия подойдёт?{' '}
          <a href="/kontakty" className="text-orange-500 hover:underline">
            Напишите нам
          </a>{' '}
          — подберём молнию под вашу задачу.
        </p>
      </Section>
      <CTASection
        title="Готовы оформить заказ?"
        description="Запросите коммерческое предложение или бесплатные образцы для испытаний."
        primaryLabel="Получить КП"
        primaryHref="/kontakty"
        secondaryLabel="Получить образцы"
        secondaryHref="/kontakty"
      />
    </>
  );
}
