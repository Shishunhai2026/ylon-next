import type { Metadata } from 'next';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import Section from '@/components/ui/Section';
import CTASection from '@/components/ui/CTASection';

export const metadata: Metadata = {
  title: 'Доставка и оплата — поставки молний YILON в Россию и СНГ',
  description:
    'Доставка герметичных молний YILON в Россию и СНГ: карго — 15–25 дней, авиа — 7–10 дней, экспресс — 3–5 дней. Оплата в USD, EUR, CNY, отсрочка для постоянных партнёров.',
};

const deliveryOptions = [
  {
    method: 'Карго-доставка',
    time: '15–25 дней',
    cost: 'от $2,5/кг',
    desc: 'Оптимально для регулярных заказов. Работаем с проверенными карго-операторами.',
  },
  {
    method: 'Авиадоставка',
    time: '7–10 дней',
    cost: 'от $5/кг',
    desc: 'Для срочных заказов и образцов. Прямые рейсы до Москвы.',
  },
  {
    method: 'Экспресс (DHL/UPS)',
    time: '3–5 дней',
    cost: 'от $15/кг',
    desc: 'Для срочных образцов и мелких партий.',
  },
];

export default function DeliveryPage() {
  return (
    <>
      <Breadcrumbs
        items={[{ label: 'Главная', href: '/' }, { label: 'Доставка и оплата' }]}
      />
      <Section
        label="Доставка и оплата"
        title="Доставка в Россию и СНГ"
        subtitle="Отлаженная логистика: регулярные поставки в Россию, Беларусь и Казахстан"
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
            <li>• Банковский перевод в USD, EUR или CNY</li>
            <li>• Новым клиентам — предоплата 30%, остаток перед отгрузкой</li>
            <li>• Постоянным партнёрам — отсрочка платежа</li>
            <li>• Отрабатываем приём платежей в рублях</li>
          </ul>
        </div>
      </Section>
      <CTASection
        title="Рассчитать стоимость доставки?"
        description="Пришлите объём заказа и город — рассчитаем точную стоимость и сроки."
        primaryLabel="Запросить расчёт"
        primaryHref="/kontakty"
      />
    </>
  );
}
