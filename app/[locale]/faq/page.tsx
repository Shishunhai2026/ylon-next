import type { Metadata } from 'next';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import Section from '@/components/ui/Section';
import FAQ from '@/components/ui/FAQ';
import CTASection from '@/components/ui/CTASection';
import { generalFAQ } from '@/data/faq';

export const metadata: Metadata = {
  title: 'Вопросы и ответы — герметичные молнии YILON',
  description:
    'Ответы на частые вопросы о молниях YILON: образцы, минимальный заказ, сроки производства, доставка в Россию, оплата, сертификация ЕАС.',
};

export default function FAQPage() {
  return (
    <>
      <Breadcrumbs
        items={[{ label: 'Главная', href: '/' }, { label: 'Вопросы и ответы' }]}
      />
      <Section
        label="FAQ"
        title="Частые вопросы"
        subtitle="Образцы, минимальный заказ, сроки, доставка и оплата — коротко о главном"
        className="!pt-8"
      >
        <div className="max-w-3xl">
          <FAQ items={generalFAQ} />
        </div>
      </Section>
      <CTASection
        title="Не нашли ответ на свой вопрос?"
        description="Напишите нам — ответим лично в течение 24 часов."
        primaryLabel="Задать вопрос"
        primaryHref="/kontakty"
      />
    </>
  );
}
