import Section from '@/components/ui/Section';
import { Product } from '@/data/products';

interface ProductSpecsProps {
  specs: Product['specs'];
}

export default function ProductSpecs({ specs }: ProductSpecsProps) {
  return (
    <Section title="Технические характеристики" variant="alt">
      <div className="max-w-2xl">
        <div className="divide-y divide-gray-200 border border-gray-200 rounded-xl bg-white overflow-hidden">
          {specs.map((spec, i) => (
            <div key={i} className="flex justify-between gap-4 p-4">
              <span className="font-medium text-navy">{spec.label}</span>
              <span className="text-gray-500 text-right">{spec.value}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
