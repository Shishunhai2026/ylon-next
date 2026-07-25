import Section from '@/components/ui/Section';
import { Product } from '@/data/products';

interface ProductFeaturesProps {
  features: Product['features'];
}

export default function ProductFeatures({ features }: ProductFeaturesProps) {
  return (
    <Section title="Ключевые особенности" variant="default">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <div
            key={i}
            className="bg-white border border-gray-200 rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-orange-400"
          >
            <div className="text-3xl mb-4 w-14 h-14 flex items-center justify-center bg-orange-500/5 rounded-xl">
              {f.icon}
            </div>
            <h3 className="font-display font-bold text-navy mb-2">{f.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{f.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
