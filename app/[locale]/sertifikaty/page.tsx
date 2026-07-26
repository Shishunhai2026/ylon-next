import type { Metadata } from 'next';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import Section from '@/components/ui/Section';
import { companyInfo } from '@/data/company';

export const metadata: Metadata = {
  title: 'Сертификаты YILON — ISO, REACH, SGS',
  description:
    'Международные сертификаты качества YILON: ISO 9001, REACH, RoHS, SGS, OEKO-TEX Standard 100. Соответствие европейским и международным стандартам.',
};

export default function CertificatesPage() {
  return (
    <>
      <Breadcrumbs
        items={[{ label: 'Главная', href: '/' }, { label: 'Сертификаты' }]}
      />
      <Section
        label="Сертификация"
        title="Международные сертификаты качества"
        subtitle="Каждая серия продукции YILON соответствует жёстким международным стандартам"
        className="!pt-8"
      >
        <div className="grid sm:grid-cols-2 gap-8 max-w-3xl">
          {companyInfo.certificates.map((cert) => (
            <div
              key={cert}
              className="bg-white border border-gray-200 rounded-xl p-6 flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-lg bg-green-50 flex items-center justify-center text-green-600 font-bold flex-shrink-0">
                ✓
              </div>
              <div>
                <h3 className="font-display font-bold text-navy text-lg mb-1">
                  {cert}
                </h3>
                <p className="text-gray-400 text-sm">
                  Сертификат действителен. Предоставляется по запросу.
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
