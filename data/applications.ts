export interface Application {
  slug: string;
  name: string;
  description: string;
  icon: string;
}

export const applications: Application[] = [
  {
    slug: 'gidrokostyumy',
    name: 'Гидрокостюмы и дайвинг',
    description: 'Молнии для сухих и полусухих гидрокостюмов: герметичный замок, стойкость к морской воде и давлению на глубине.',
    icon: '🤿',
  },
  {
    slug: 'voennoe-snaryazhenie',
    name: 'Военная экипировка',
    description: 'Защитные костюмы РХБЗ, спасательное снаряжение, гермомешки и чехлы для спецподразделений.',
    icon: '🪖',
  },
  {
    slug: 'autdoor-snaryazhenie',
    name: 'Туризм и спорт',
    description: 'Гермомешки, палатки, туристические рюкзаки, снаряжение для водного туризма и альпинизма.',
    icon: '🏕️',
  },
  {
    slug: 'meditsina',
    name: 'Медицина и защита',
    description: 'Защитные костюмы, изоляционные боксы, герметичные чехлы для диагностического оборудования.',
    icon: '🏥',
  },
  {
    slug: 'promyshlennost',
    name: 'Промышленность',
    description: 'Скоростные рулонные ворота, герметизация промышленных проёмов, защита от пыли и сквозняков.',
    icon: '🏗️',
  },
  {
    slug: 'sumki-ekipirovka',
    name: 'Сумки и экипировка',
    description: 'Влагозащитные сумки, чехлы для электроники, герметичные контейнеры и боксы.',
    icon: '🎒',
  },
];
