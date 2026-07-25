import Button from '@/components/ui/Button';

interface ProductHeroProps {
  name: string;
  nameRu: string;
  description: string;
  image?: string;
}

export default function ProductHero({
  name,
  nameRu,
  description,
  image,
}: ProductHeroProps) {
  return (
    <section className="pt-16 pb-16 bg-gradient-to-br from-navy to-blue relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern text-white opacity-[0.05]" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-3 block">
              {name}
            </span>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              {nameRu}
            </h1>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex gap-4 flex-wrap">
              <Button variant="primary" size="lg" href="/kontakty">
                Запросить КП
              </Button>
              <Button
                variant="outline"
                size="lg"
                href="/kontakty"
                className="!text-white !border-white/25"
              >
                Запросить образцы
              </Button>
            </div>
          </div>
          <div className="aspect-video bg-navy-light rounded-xl border border-white/10 overflow-hidden flex items-center justify-center text-white/20 text-lg">
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={image}
                alt={nameRu}
                className="w-full h-full object-cover"
              />
            ) : (
              <span>
                {name} — {nameRu}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
