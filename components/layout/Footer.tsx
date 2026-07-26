import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { footerProducts, footerInfo } from '@/data/navigation';
import { SITE_CONFIG } from '@/lib/constants';

export default function Footer() {
  const t = useTranslations();

  return (
    <footer className="bg-navy border-t border-white/5 text-white/50">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <h4 className="font-display text-white font-bold mb-4">
              {t('footer.about')}
            </h4>
            <p className="text-sm leading-relaxed mb-3">
              {t('footer.aboutText')}
            </p>
            <p className="text-sm leading-relaxed">{t('footer.aboutText2')}</p>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display text-white font-bold mb-4">
              {t('footer.products')}
            </h4>
            {footerProducts.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block text-sm mb-2 hover:text-orange-400 transition-colors"
              >
                {t(item.labelKey)}
              </Link>
            ))}
          </div>

          {/* Info */}
          <div>
            <h4 className="font-display text-white font-bold mb-4">
              {t('footer.info')}
            </h4>
            {footerInfo.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block text-sm mb-2 hover:text-orange-400 transition-colors"
              >
                {t(item.labelKey)}
              </Link>
            ))}
          </div>

          {/* Contacts */}
          <div>
            <h4 className="font-display text-white font-bold mb-4">
              {t('footer.contacts')}
            </h4>
            <p className="text-sm mb-2">✉️ {SITE_CONFIG.email}</p>
            <p className="text-sm mb-2">📱 WhatsApp</p>
            <p className="text-sm">📱 Telegram: {SITE_CONFIG.telegram}</p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 text-center text-xs text-white/30">
          <p>
            &copy; {new Date().getFullYear()} {t('footer.copyright')} | Дунтай
            YILON Наука и Технологии, ООО |{' '}
            <a
              href={SITE_CONFIG.enDomain}
              className="hover:text-white/50 transition-colors"
            >
              {SITE_CONFIG.enDomain.replace('https://', '')}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
