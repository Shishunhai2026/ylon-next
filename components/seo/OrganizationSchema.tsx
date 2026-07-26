import { SITE_CONFIG } from '@/lib/constants';

export default function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'YILON — герметичные и водонепроницаемые молнии',
    alternateName: ['YILON', 'YILON Zipper', 'YILON Россия'],
    url: SITE_CONFIG.domain,
    description:
      'Производитель газонепроницаемых и водонепроницаемых застёжек-молний для сухих гидрокостюмов, военной экипировки, туристического снаряжения и промышленности.',
    foundingDate: String(SITE_CONFIG.foundingYear),
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'CN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: SITE_CONFIG.email,
      availableLanguage: ['Russian', 'English', 'Chinese'],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
