import { useTranslations } from 'next-intl';

const ICONS = ['🏭', '✅', '🌍', '🔬'];
const KEYS = [
  'trustBar.experience',
  'trustBar.iso',
  'trustBar.delivery',
  'trustBar.certifications',
];

export default function TrustBar() {
  const t = useTranslations();

  return (
    <div className="bg-navy border-y border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 py-7 gap-4">
          {KEYS.map((key, i) => (
            <div
              key={key}
              className="flex items-center gap-3 justify-center text-white/60 text-sm font-medium"
            >
              <span className="text-xl w-10 h-10 flex items-center justify-center bg-orange-500/10 rounded-md flex-shrink-0">
                {ICONS[i]}
              </span>
              <span>{t(key)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
