import { useTranslations } from 'next-intl';

export default function HomePage() {
  const t = useTranslations();
  return (
    <div className="section-padding">
      <div className="container mx-auto px-4">
        <h1 className="font-display text-3xl font-bold text-navy">
          {t('hero.title')} {t('hero.titleAccent')}
        </h1>
      </div>
    </div>
  );
}
