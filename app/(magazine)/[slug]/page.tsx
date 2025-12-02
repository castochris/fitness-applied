import { notFound } from 'next/navigation';
import { getArticleBySlug } from '@/lib/cms';
import { Prose } from '@/components/Prose';
import { SubscribeCta } from '@/components/SubscribeCta';
import { ArticleCardMeta } from '@/components/ArticleCardMeta';
import { track } from '@/lib/analytics';

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const article = await getArticleBySlug(params.slug);
  if (!article) return notFound();
  track('article_view', { slug: params.slug, category: article.category });

  return (
    <article className="mx-auto max-w-3xl p-8">
      <ArticleCardMeta
        title={article.title}
        author={article.author}
        publishedAt={article.publishedAt}
        updatedAt={article.updatedAt}
        claims={article.claims}
        references={article.references}
        version={article.version}
      />
      <Prose html={article.html} />
      <SubscribeCta source="article_bottom" />
    </article>
  );
}
