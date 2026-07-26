import type { Metadata } from 'next';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import Section from '@/components/ui/Section';
import Stats from '@/components/ui/Stats';
import CTASection from '@/components/ui/CTASection';
import { companyInfo } from '@/data/company';

export const metadata: Metadata = {
  title: 'О компании YILON — производитель герметичных молний с 1998 года',
  description:
    'YILON — китайский производитель газонепроницаемых и водонепроницаемых застёжек-молний. Собственное производство полного цикла, сертификаты ISO 9001, REACH, RoHS. Поставки в Россию и СНГ.',
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs
        items={[{ label: 'Главная', href: '/' }, { label: 'О компании' }]}
      />
      <Section
        label="О компании"
        title={`${companyInfo.nameShort} — производство герметичных молний полного цикла`}
        subtitle={companyInfo.description}
        className="!pt-8"
      >
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <h3 className="font-display text-2xl font-bold text-navy mb-4">
              Наша история
            </h3>
            <p className="text-gray-500 leading-relaxed mb-4">
              Компания YILON основана в {companyInfo.founded} году. Мы начинали
              как небольшое производство швейной фурнитуры, а сегодня поставляем
              герметичные застёжки-молнии заказчикам более чем в 30 стран.
            </p>
            <p className="text-gray-500 leading-relaxed mb-4">
              Сейчас YILON — это производство полного цикла: собственные
              разработки рецептур TPU, автоматизированные линии сборки и
              лаборатория, которая испытывает каждую партию на герметичность и
              прочность.
            </p>
            <h3 className="font-display text-2xl font-bold text-navy mb-4 mt-8">
              Наша миссия
            </h3>
            <p className="text-gray-500 leading-relaxed">
              Давать производителям одежды, снаряжения и промышленного
              оборудования герметизирующие решения уровня YKK и TIZIP — по цене
              прямого производителя.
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
        description="Напишите нам — расскажем о производственных возможностях и ответим на вопросы."
        primaryLabel="Связаться с нами"
        primaryHref="/kontakty"
      />
    </>
  );
}
