import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import BlogCard from '@/components/blog/BlogCard';
import BlogSidebar from '@/components/blog/BlogSidebar';
import { getAllPosts } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Блог — статьи о герметичных молниях | YILON',
  description:
    'Полезные статьи и руководства по выбору, применению и обслуживанию герметичных и водонепроницаемых молний. Технические обзоры, сравнения, кейсы.',
};

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const posts = getAllPosts();

  return (
    <>
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Блог' }]} />
      <section className="section-padding !pt-8">
        <div className="container mx-auto px-4">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-500 mb-3 block">
            Блог
          </span>
          <div className="w-14 h-0.5 bg-orange-500 rounded mb-6" />
          <h1 className="font-display text-3xl md:text-4xl font-bold text-navy mb-4">
            Статьи и руководства
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mb-12">
            Полезные материалы по выбору, применению и тестированию герметичных
            застёжек-молний
          </p>

          <div className="grid lg:grid-cols-4 gap-10">
            <div className="lg:col-span-3">
              {posts.length > 0 ? (
                <div className="grid sm:grid-cols-2 gap-6">
                  {posts.map((post) => (
                    <BlogCard key={post.slug} post={post} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 text-gray-400">
                  <p className="text-lg">Пока нет статей</p>
                  <p className="text-sm mt-2">
                    Скоро здесь появятся полезные материалы
                  </p>
                </div>
              )}
            </div>
            <div className="lg:col-span-1">
              <BlogSidebar />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
