import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import { Product } from '@/data/products';

interface ProductsGridProps {
  products: Product[];
}

export default function ProductsGrid({ products }: ProductsGridProps) {
  return (
    <Section
      label="Наша продукция"
      title="Серии герметичных молний"
      subtitle="Пять серий застёжек-молний — от влагозащитных для одежды до газонепроницаемых для гидрокостюмов и промышленных ворот"
      id="products"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <Card
            key={p.slug}
            image={p.images[0]}
            imageAlt={p.nameRu}
            title={p.name}
            description={p.heroDescription.slice(0, 120) + '…'}
            href={`/produktsiya/${p.slug}`}
          />
        ))}
      </div>
    </Section>
  );
}
