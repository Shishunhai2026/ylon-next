import type { Metadata } from 'next';
import Link from 'next/link';
import { setRequestLocale } from 'next-intl/server';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import Section from '@/components/ui/Section';
import CTASection from '@/components/ui/CTASection';
import { applications } from '@/data/applications';

export const metadata: Metadata = {
  title: 'Молнии по отраслям — решения YILON для вашего применения',
  description:
    'Герметичные и влагозащитные молнии YILON для гидрокостюмов, военной экипировки, туристического снаряжения, медицины и промышленности. Подберём серию под вашу задачу.',
};

export default async function SolutionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Breadcrumbs
        items={[{ label: 'Главная', href: '/' }, { label: 'Отрасли' }]}
      />
      <Section
        label="Отрасли"
        title="Решения по отраслям"
        subtitle="Шесть ключевых применений застёжек-молний YILON — с подходящими сериями для каждого"
        className="!pt-8"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {applications.map((app) => (
            <Link
              key={app.slug}
              href={`/resheniya/${app.slug}`}
              className="bg-white border border-gray-200 rounded-xl p-8 transition-all duration-300 hover:shadow-lg hover:border-orange-400 hover:-translate-y-1 no-underline group"
            >
              <div className="text-5xl mb-6">{app.icon}</div>
              <h3 className="font-display font-bold text-navy text-xl mb-3 group-hover:text-orange-500 transition-colors">
                {app.name}
              </h3>
              <p className="text-gray-500 leading-relaxed">{app.description}</p>
              <span className="inline-flex items-center gap-1 text-orange-500 font-semibold mt-4 group-hover:gap-2 transition-all">
                Подробнее →
              </span>
            </Link>
          ))}
        </div>
      </Section>
      <CTASection
        title="Не нашли свою отрасль?"
        description="Мы работаем и с нестандартными применениями. Опишите задачу — предложим решение."
        primaryLabel="Связаться с нами"
        primaryHref="/kontakty"
      />
    </>
  );
}
