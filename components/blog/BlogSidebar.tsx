import Link from 'next/link';
import { getCategories } from '@/lib/blog';

export default function BlogSidebar() {
  const categories = getCategories();

  return (
    <aside className="space-y-8">
      <div className="bg-gray-50 rounded-xl p-6">
        <h3 className="font-display font-bold text-navy mb-4">Категории</h3>
        {categories.length > 0 ? (
          <ul className="space-y-2">
            {categories.map((cat) => (
              <li key={cat}>
                <span className="text-gray-500 text-sm">📁 {cat}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400 text-sm">Пока нет категорий</p>
        )}
      </div>
      <div className="bg-orange-50 rounded-xl p-6">
        <h3 className="font-display font-bold text-navy mb-2">Нужна помощь?</h3>
        <p className="text-gray-500 text-sm mb-3">
          Не знаете какую молнию выбрать?
        </p>
        <Link
          href="/kontakty"
          className="text-orange-500 font-semibold text-sm hover:underline"
        >
          Свяжитесь с нами →
        </Link>
      </div>
    </aside>
  );
}
