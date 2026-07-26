import Section from '@/components/ui/Section';

const ADVANTAGES = [
  {
    icon: '💰',
    title: 'До 40% дешевле аналогов',
    text: 'Сопоставимое с YKK и TIZIP качество при существенно более низкой цене благодаря прямым поставкам от производителя.',
  },
  {
    icon: '🏭',
    title: 'Полный производственный цикл',
    text: 'От разработки рецептуры TPU-компаунда до финальной сборки — контролируем каждый этап производства.',
  },
  {
    icon: '🔬',
    title: 'Собственная лаборатория',
    text: 'Каждая партия проходит тесты на герметичность, разрывную нагрузку, циклическую прочность и термостойкость.',
  },
  {
    icon: '🎨',
    title: 'Кастомизация под проект',
    text: 'Любые цвета по Pantone, нестандартные размеры и конфигурации. Разработка под техническое задание заказчика.',
  },
];

export default function Advantages() {
  return (
    <Section
      label="Преимущества"
      title="Почему выбирают YILON"
      subtitle="Надёжная альтернатива европейским и японским брендам с подтверждённым качеством"
      variant="alt"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {ADVANTAGES.map((adv, i) => (
          <div
            key={i}
            className="bg-white border border-gray-200 rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-orange-400"
          >
            <div className="text-3xl mb-4 w-14 h-14 flex items-center justify-center bg-orange-500/5 rounded-xl">
              {adv.icon}
            </div>
            <h3 className="font-display font-bold text-navy mb-2">
              {adv.title}
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">{adv.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
