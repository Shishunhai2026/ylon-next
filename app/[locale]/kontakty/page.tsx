'use client';

import { useState } from 'react';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import Section from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import { SITE_CONFIG } from '@/lib/constants';

const inputClasses =
  'w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition';
const labelClasses = 'block text-sm font-medium text-navy mb-2';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Breadcrumbs
        items={[{ label: 'Главная', href: '/' }, { label: 'Контакты' }]}
      />
      <Section
        label="Контакты"
        title="Свяжитесь с нами"
        subtitle="Отвечаем в течение 24 часов, консультируем на русском языке"
        className="!pt-8"
      >
        <div className="grid md:grid-cols-5 gap-12">
          <div className="md:col-span-3">
            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                <div className="text-4xl mb-4">✅</div>
                <h3 className="font-display text-xl font-bold text-navy mb-2">
                  Заявка отправлена
                </h3>
                <p className="text-gray-500">
                  Ответим в течение 24 часов в рабочие дни.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className={labelClasses}>Имя *</label>
                  <input
                    type="text"
                    required
                    placeholder="Иван Петров"
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label className={labelClasses}>Электронная почта *</label>
                  <input
                    type="email"
                    required
                    placeholder="name@company.ru"
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label className={labelClasses}>Компания</label>
                  <input
                    type="text"
                    placeholder="ООО «Ваша компания»"
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label className={labelClasses}>Сообщение *</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Опишите задачу: тип молнии, объём, сроки"
                    className={inputClasses}
                  />
                </div>
                <Button type="submit" variant="primary" size="lg">
                  Отправить заявку
                </Button>
              </form>
            )}
          </div>
          <div className="md:col-span-2 space-y-6">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-display font-bold text-navy mb-4">
                Контактная информация
              </h3>
              <div className="space-y-3 text-sm text-gray-500">
                <p>✉️ {SITE_CONFIG.email}</p>
                <p>📱 WhatsApp: +86 138 0000 0000</p>
                <p>📱 Telegram: {SITE_CONFIG.telegram}</p>
                <p>🏭 Дунтай YILON Наука и Технологии, ООО</p>
              </div>
            </div>
            <div className="bg-orange-50 rounded-xl p-6">
              <h3 className="font-display font-bold text-navy mb-2">
                Работаем с заказчиками из
              </h3>
              <p className="text-sm text-gray-500">
                России, Беларуси, Казахстана, Узбекистана, Киргизии, Армении и
                других стран СНГ
              </p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
