import Section from '@/components/ui/Section';

const ADVANTAGES = [
  {
    icon: '💰',
    title: 'До 40% дешевле YKK и TIZIP',
    text: 'Та же конструкция и герметичность, что у европейских и японских аналогов, — без посредников и брендовой наценки.',
  },
  {
    icon: '🏭',
    title: 'Полный цикл производства',
    text: 'От рецептуры TPU-компаунда до сборки готовых молний — контролируем каждый этап на собственном производстве.',
  },
  {
    icon: '🔬',
    title: 'Испытательная лаборатория',
    text: 'Каждая партия проходит тесты: гидростатическое давление, разрывная нагрузка, циклический ресурс, термостойкость.',
  },
  {
    icon: '🎨',
    title: 'Производство под заказ',
    text: 'Цвет по Pantone, нестандартная ширина тесьмы и длина, разработка под ваше техническое задание.',
  },
];

export default function Advantages() {
  return (
    <Section
      label="Преимущества"
      title="Почему выбирают YILON"
      subtitle="Рабочая альтернатива европейским и японским брендам с подтверждённым качеством"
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
