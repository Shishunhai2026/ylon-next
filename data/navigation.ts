export interface NavItem {
  labelKey: string;
  href: string;
  children?: { labelKey: string; href: string }[];
}

export const mainNav: NavItem[] = [
  { labelKey: 'nav.home', href: '/' },
  {
    labelKey: 'nav.products',
    href: '/produktsiya',
    children: [
      { labelKey: 'nav.plasticproof', href: '/produktsiya/plasticproof' },
      { labelKey: 'nav.metalproof', href: '/produktsiya/metalproof' },
      { labelKey: 'nav.easyproof', href: '/produktsiya/easyproof' },
      { labelKey: 'nav.industrial', href: '/produktsiya/promyshlennye' },
      { labelKey: 'nav.fireproof', href: '/produktsiya/ognestojkie' },
    ],
  },
  { labelKey: 'nav.solutions', href: '/resheniya' },
  { labelKey: 'nav.production', href: '/proizvodstvo' },
  { labelKey: 'nav.about', href: '/o-kompanii' },
  { labelKey: 'nav.certificates', href: '/sertifikaty' },
  { labelKey: 'nav.blog', href: '/blog' },
  { labelKey: 'nav.contacts', href: '/kontakty' },
];

export const footerProducts: NavItem[] = [
  { labelKey: 'nav.plasticproof', href: '/produktsiya/plasticproof' },
  { labelKey: 'nav.metalproof', href: '/produktsiya/metalproof' },
  { labelKey: 'nav.easyproof', href: '/produktsiya/easyproof' },
  { labelKey: 'nav.industrial', href: '/produktsiya/promyshlennye' },
  { labelKey: 'nav.fireproof', href: '/produktsiya/ognestojkie' },
];

export const footerInfo: NavItem[] = [
  { labelKey: 'nav.production', href: '/proizvodstvo' },
  { labelKey: 'nav.solutions', href: '/resheniya' },
  { labelKey: 'nav.about', href: '/o-kompanii' },
  { labelKey: 'nav.certificates', href: '/sertifikaty' },
  { labelKey: 'nav.delivery', href: '/dostavka' },
  { labelKey: 'nav.faq', href: '/faq' },
  { labelKey: 'nav.blog', href: '/blog' },
  { labelKey: 'nav.contacts', href: '/kontakty' },
];
