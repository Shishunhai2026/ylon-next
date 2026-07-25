import { useTranslations } from 'next-intl';
import Button from '@/components/ui/Button';
import OrganizationSchema from '@/components/seo/OrganizationSchema';

export default function Hero() {
  const t = useTranslations();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy via-navy to-blue">
      <div className="absolute inset-0 bg-dot-pattern text-white opacity-[0.06]" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
      <OrganizationSchema />
      <div className="container mx-auto px-4 relative z-10">
        <div className="py-24 md:py-32 max-w-3xl">
          <span className="inline-flex items-center gap-2 text-orange-400 text-xs font-bold uppercase tracking-widest mb-6 bg-orange-500/10 px-3 py-1.5 rounded-full">
            {t('hero.tag')}
          </span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            {t('hero.title')}{' '}
            <span className="text-gradient-orange">{t('hero.titleAccent')}</span>
          </h1>
          <p className="text-white/60 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl">
            {t('hero.subtitle')}
          </p>
          <div className="flex gap-4 flex-wrap">
            <Button variant="primary" size="lg" href="/kontakty">
              {t('hero.ctaPrimary')}
            </Button>
            <Button
              variant="outline"
              size="lg"
              href="/kontakty"
              className="!text-white !border-white/25 hover:!border-white"
            >
              {t('hero.ctaSecondary')}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
