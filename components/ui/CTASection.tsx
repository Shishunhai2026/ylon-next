import Button from '@/components/ui/Button';

interface CTASectionProps {
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function CTASection({
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: CTASectionProps) {
  return (
    <section className="section-padding bg-gradient-to-br from-navy to-blue relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.08),transparent)]" />
      <div className="container mx-auto px-4 text-center relative z-10">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">
          {title}
        </h2>
        <p className="text-white/50 text-lg max-w-xl mx-auto mb-8">
          {description}
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button variant="primary" size="lg" href={primaryHref}>
            {primaryLabel}
          </Button>
          {secondaryLabel && secondaryHref && (
            <Button
              variant="outline"
              size="lg"
              href={secondaryHref}
              className="!text-white !border-white/25 hover:!border-white"
            >
              {secondaryLabel}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
