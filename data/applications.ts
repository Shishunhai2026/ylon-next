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
    description: 'Сухие и полусухие гидрокостюмы. Герметизация швов, устойчивость к морской воде и давлению.',
    icon: '🤿',
  },
  {
    slug: 'voennoe-snaryazhenie',
    name: 'Военное снаряжение',
    description: 'Защитные костюмы РХБЗ, спасательное снаряжение, гермомешки для спецподразделений.',
    icon: '🪖',
  },
  {
    slug: 'autdoor-snaryazhenie',
    name: 'Туризм и спорт',
    description: 'Гермомешки, палатки, туристические рюкзаки, водный туризм, альпинистское снаряжение.',
    icon: '🏕️',
  },
  {
    slug: 'meditsina',
    name: 'Медицина и защита',
    description: 'Защитные костюмы, изоляционные камеры, чехлы для диагностического оборудования.',
    icon: '🏥',
  },
  {
    slug: 'promyshlennost',
    name: 'Промышленность',
    description: 'Скоростные рулонные ворота, герметизация промышленных проёмов, защита от пыли.',
    icon: '🏗️',
  },
  {
    slug: 'sumki-ekipirovka',
    name: 'Сумки и экипировка',
    description: 'Водонепроницаемые сумки, чехлы для электроники, герметичные контейнеры.',
    icon: '🎒',
  },
];
