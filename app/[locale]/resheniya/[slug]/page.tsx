import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import CTASection from '@/components/ui/CTASection';
import { applications } from '@/data/applications';
import { getProductsByApplication } from '@/data/products';
import { LOCALES } from '@/lib/constants';

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    applications.map((app) => ({ locale, slug: app.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const app = applications.find((a) => a.slug === slug);
  if (!app) return {};
  return {
    title: `${app.name} — герметичные молнии YILON`,
    description: app.description,
  };
}

export default async function SolutionPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const app = applications.find((a) => a.slug === slug);
  if (!app) notFound();

  const relatedProducts = getProductsByApplication(slug);

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Главная', path: '/' },
          { name: 'Решения', path: '/resheniya' },
          { name: app.name, path: `/resheniya/${app.slug}` },
        ]}
      />
      <Breadcrumbs
        items={[
          { label: 'Главная', href: '/' },
          { label: 'Решения', href: '/resheniya' },
          { label: app.name },
        ]}
      />
      <Section
        label="Отрасль"
        title={app.name}
        subtitle={app.description}
        className="!pt-8"
      >
        <div className="text-6xl mb-8">{app.icon}</div>
      </Section>
      {relatedProducts.length > 0 && (
        <Section title="Подходящие продукты" variant="alt">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <Card
                key={p.slug}
                title={`${p.name} — ${p.nameRu}`}
                description={p.heroDescription}
                href={`/produktsiya/${p.slug}`}
                image={p.images[0]}
                imageAlt={p.nameRu}
              />
            ))}
          </div>
        </Section>
      )}
      <CTASection
        title={`Нужны молнии для отрасли «${app.name}»?`}
        description="Отправьте запрос с описанием задачи — подберём оптимальное решение."
        primaryLabel="Получить консультацию"
        primaryHref="/kontakty"
      />
    </>
  );
}
