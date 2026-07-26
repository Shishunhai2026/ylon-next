import type { Metadata } from 'next';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import Section from '@/components/ui/Section';
import FAQ from '@/components/ui/FAQ';
import CTASection from '@/components/ui/CTASection';
import { generalFAQ } from '@/data/faq';

export const metadata: Metadata = {
  title: 'Часто задаваемые вопросы — герметичные молнии YILON',
  description:
    'Ответы на часто задаваемые вопросы: заказ образцов, MOQ, сроки изготовления, доставка в Россию, оплата, сертификация.',
};

export default function FAQPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'FAQ' }]} />
      <Section
        label="FAQ"
        title="Часто задаваемые вопросы"
        subtitle="Ответы на самые популярные вопросы о продукции YILON и условиях сотрудничества"
        className="!pt-8"
      >
        <div className="max-w-3xl">
          <FAQ items={generalFAQ} />
        </div>
      </Section>
      <CTASection
        title="Не нашли ответ?"
        description="Напишите нам — ответим лично в течение 24 часов."
        primaryLabel="Задать вопрос"
        primaryHref="/kontakty"
      />
    </>
  );
}
