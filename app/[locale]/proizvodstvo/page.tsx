import type { Metadata } from 'next';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import Section from '@/components/ui/Section';
import CTASection from '@/components/ui/CTASection';

export const metadata: Metadata = {
  title: 'Производство герметичных молний YILON',
  description:
    'Полный производственный цикл YILON: от разработки TPU-компаунда до финальной сборки. Современное оборудование, лаборатория тестирования, контроль качества.',
};

const productionSteps = [
  {
    title: 'R&D и разработка',
    text: 'Собственная лаборатория разрабатывает рецептуры TPU-компаундов с заданными свойствами: гибкость, адгезия, устойчивость к гидролизу и УФ-излучению.',
  },
  {
    title: 'Подготовка ленты',
    text: 'Высокопрочная полиэфирная лента проходит предварительную обработку для максимальной адгезии TPU-покрытия.',
  },
  {
    title: 'Нанесение TPU-покрытия',
    text: 'Двустороннее нанесение TPU методом горячего ламинирования. Строгий контроль толщины и равномерности покрытия.',
  },
  {
    title: 'Формирование зубьев',
    text: 'Автоматизированные линии формовки зубьев из POM, латуни, алюминия или PPS с точностью до 0.05 мм.',
  },
  {
    title: 'Сборка и калибровка',
    text: 'Роботизированная сборка бегунков, наконечников и ограничителей. Калибровка усилия хода бегунка.',
  },
  {
    title: 'Тестирование и ОТК',
    text: 'Каждая партия проходит тесты: гидростатическое давление, разрывная нагрузка, циклическая прочность, термостойкость.',
  },
];

export default function ProductionPage() {
  return (
    <>
      <Breadcrumbs
        items={[{ label: 'Главная', href: '/' }, { label: 'Производство' }]}
      />
      <Section
        label="Производство"
        title="Как производятся герметичные молнии YILON"
        subtitle="Полный производственный цикл под одной крышей — от разработки до отгрузки"
        className="!pt-8"
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {productionSteps.map((step, i) => (
            <div
              key={i}
              className="relative pl-8 border-l-2 border-orange-200 hover:border-orange-500 transition-colors py-2"
            >
              <div className="absolute left-0 top-3 -translate-x-1/2 w-4 h-4 rounded-full bg-orange-500 text-white text-[10px] flex items-center justify-center font-bold">
                {i + 1}
              </div>
              <h3 className="font-display font-bold text-navy mb-2">
                {step.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </Section>
      <CTASection
        title="Заинтересовались?"
        description="Организуем видеотур по производству для серьёзных партнёров."
        primaryLabel="Запросить информацию"
        primaryHref="/kontakty"
      />
    </>
  );
}
