import type { Metadata } from 'next';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import Section from '@/components/ui/Section';
import CTASection from '@/components/ui/CTASection';

export const metadata: Metadata = {
  title: 'Доставка герметичных молний в Россию и СНГ | YILON',
  description:
    'Доставка герметичных молний YILON в Россию и страны СНГ. Карго-доставка от 15 дней, авиадоставка от 7 дней. Условия оплаты для российских клиентов.',
};

const deliveryOptions = [
  {
    method: 'Карго-доставка',
    time: '15-25 дней',
    cost: 'от $2.5/кг',
    desc: 'Оптимальный вариант для регулярных заказов. Работаем с проверенными карго-операторами.',
  },
  {
    method: 'Авиадоставка',
    time: '7-10 дней',
    cost: 'от $5/кг',
    desc: 'Для срочных заказов и образцов. Прямые рейсы до Москвы.',
  },
  {
    method: 'Экспресс (DHL/UPS)',
    time: '3-5 дней',
    cost: 'от $15/кг',
    desc: 'Для срочных образцов и мелких партий.',
  },
];

export default function DeliveryPage() {
  return (
    <>
      <Breadcrumbs
        items={[{ label: 'Главная', href: '/' }, { label: 'Доставка' }]}
      />
      <Section
        label="Доставка"
        title="Доставка в Россию и СНГ"
        subtitle="Отработанная логистика с регулярными поставками в Россию, Беларусь и Казахстан"
        className="!pt-8"
      >
        <div className="grid sm:grid-cols-3 gap-6 mb-12">
          {deliveryOptions.map((opt) => (
            <div
              key={opt.method}
              className="bg-white border border-gray-200 rounded-xl p-6 text-center hover:shadow-lg hover:border-orange-400 transition-all"
            >
              <h3 className="font-display font-bold text-navy text-lg mb-3">
                {opt.method}
              </h3>
              <div className="text-orange-500 font-bold text-2xl mb-1">
                {opt.time}
              </div>
              <div className="text-gray-400 text-sm mb-3">{opt.cost}</div>
              <p className="text-gray-500 text-sm">{opt.desc}</p>
            </div>
          ))}
        </div>
        <div className="bg-gray-50 rounded-xl p-8 max-w-2xl">
          <h3 className="font-display font-bold text-navy mb-4">
            Условия оплаты
          </h3>
          <ul className="space-y-3 text-gray-500 text-sm">
            <li>• Банковский перевод в USD, EUR, CNY</li>
            <li>
              • Предоплата 30%, остаток перед отгрузкой — для новых клиентов
            </li>
            <li>• Отсрочка платежа — для постоянных партнёров</li>
            <li>• Прорабатываем приём платежей в рублях</li>
          </ul>
        </div>
      </Section>
      <CTASection
        title="Рассчитать стоимость доставки?"
        description="Отправьте запрос с указанием объёма и города доставки — рассчитаем точную стоимость."
        primaryLabel="Запросить расчёт"
        primaryHref="/kontakty"
      />
    </>
  );
}
