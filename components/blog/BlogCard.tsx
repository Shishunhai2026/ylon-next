import Link from 'next/link';
import { BlogPost } from '@/lib/blog';

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="bg-white border border-gray-200 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-orange-400 hover:-translate-y-1 group">
      {post.image && (
        <div className="aspect-video bg-gray-100 flex items-center justify-center text-gray-400 text-sm overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}
      <div className="p-5">
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
          <span className="bg-orange-50 text-orange-500 px-2 py-1 rounded-full font-medium">
            {post.category}
          </span>
          <span>{new Date(post.date).toLocaleDateString('ru-RU')}</span>
        </div>
        <h3 className="font-display font-bold text-navy text-lg mb-2">
          <Link
            href={`/blog/${post.slug}`}
            className="hover:text-orange-500 transition-colors"
          >
            {post.title}
          </Link>
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-3">
          {post.description}
        </p>
        <div className="flex flex-wrap gap-1">
          {post.tags.map((tag) => (
            <span key={tag} className="text-xs text-gray-400">
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
