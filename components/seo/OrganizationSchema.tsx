import { SITE_CONFIG } from '@/lib/constants';

export default function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'SZIP — герметичные и водонепроницаемые молнии',
    alternateName: ['SZIP', 'SZIP Zipper', 'SZIP Россия'],
    url: SITE_CONFIG.domain,
    description:
      'Производитель газонепроницаемых и водонепроницаемых молний для гидрокостюмов, военного снаряжения, туристической экипировки и промышленного применения.',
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
