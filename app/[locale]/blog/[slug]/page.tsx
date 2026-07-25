import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import BlogContent from '@/components/blog/BlogContent';
import CTASection from '@/components/ui/CTASection';
import { getAllPosts, getPost, getPostContent } from '@/lib/blog';
import { LOCALES } from '@/lib/constants';

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  const posts = getAllPosts();
  return LOCALES.flatMap((locale) =>
    posts.map((post) => ({ locale, slug: post.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags.join(', '),
    openGraph: { type: 'article', images: post.image ? [post.image] : [] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = getPost(slug);
  if (!post) notFound();

  const content = getPostContent(slug);
  if (content === null) notFound();

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Главная', path: '/' },
          { name: 'Блог', path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />
      <Breadcrumbs
        items={[
          { label: 'Главная', href: '/' },
          { label: 'Блог', href: '/blog' },
          { label: post.title },
        ]}
      />

      <article className="section-padding !pt-8">
        <div className="container-narrow">
          <header className="mb-10">
            <div className="flex items-center gap-3 text-sm text-gray-400 mb-4 flex-wrap">
              <span className="bg-orange-50 text-orange-500 px-2 py-1 rounded-full font-medium">
                {post.category}
              </span>
              <span>
                {new Date(post.date).toLocaleDateString('ru-RU', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
              {post.author && <span>• {post.author}</span>}
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-navy mb-4">
              {post.title}
            </h1>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </header>

          <BlogContent source={content} />
        </div>
      </article>

      <CTASection
        title="Остались вопросы?"
        description="Напишите нам — поможем с выбором и рассчитаем стоимость."
        primaryLabel="Связаться с нами"
        primaryHref="/kontakty"
      />
    </>
  );
}
