import type { Metadata } from 'next';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import Section from '@/components/ui/Section';
import Stats from '@/components/ui/Stats';
import CTASection from '@/components/ui/CTASection';
import { companyInfo } from '@/data/company';

export const metadata: Metadata = {
  title: 'О компании YILON — производитель герметичных молний',
  description:
    'YILON — китайский производитель газонепроницаемых и водонепроницаемых молний с 1998 года. Собственное производство, международные сертификаты. Доставка в Россию.',
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs
        items={[{ label: 'Главная', href: '/' }, { label: 'О компании' }]}
      />
      <Section
        label="О компании"
        title={`${companyInfo.nameShort} — производитель герметичных молний`}
        subtitle={companyInfo.description}
        className="!pt-8"
      >
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <h3 className="font-display text-2xl font-bold text-navy mb-4">
              Наша история
            </h3>
            <p className="text-gray-500 leading-relaxed mb-4">
              Основанная в {companyInfo.founded} году, компания YILON прошла
              путь от небольшого производителя фурнитуры до одного из ведущих
              поставщиков герметичных застёжек-молний на международном рынке.
            </p>
            <p className="text-gray-500 leading-relaxed mb-4">
              Сегодня YILON — это современное производство полного цикла: от
              R&D и разработки рецептур TPU до автоматизированной сборки и
              контроля качества каждой единицы продукции.
            </p>
            <h3 className="font-display text-2xl font-bold text-navy mb-4 mt-8">
              Наша миссия
            </h3>
            <p className="text-gray-500 leading-relaxed">
              Обеспечивать производителей снаряжения, одежды и промышленного
              оборудования надёжными герметизирующими решениями, которые не
              уступают по качеству европейским аналогам, но доступнее по цене.
            </p>
          </div>
          <div className="bg-gray-50 rounded-xl p-8">
            <h3 className="font-display font-bold text-navy mb-6">
              Международные сертификаты
            </h3>
            <ul className="space-y-3">
              {companyInfo.certificates.map((cert) => (
                <li key={cert} className="flex items-center gap-3 text-gray-600">
                  <span className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs flex-shrink-0">
                    ✓
                  </span>
                  {cert}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <Stats items={companyInfo.stats} />
      <CTASection
        title="Хотите узнать больше?"
        description="Отправьте запрос — расскажем о производственных возможностях и ответим на все вопросы."
        primaryLabel="Связаться с нами"
        primaryHref="/kontakty"
      />
    </>
  );
}
