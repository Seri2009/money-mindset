import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import MainLayout from '@/components/MainLayout';
import ArticleCard from '@/components/ArticleCard';
import { Separator } from '@/components/ui/separator';
import { getArticleBySlug, getRecentArticles } from '@/data/generated-articles';
import { formatViews } from '@/types/article';
import { useLang } from '@/i18n/LanguageContext';
import { Languages } from 'lucide-react';
import { Eye } from 'lucide-react';
import { NotFound } from './NotFound';
import ReactMarkdown from 'react-markdown';
import { PathBanner, PathFooter } from '@/components/ArticlePathTools';

const ArticlePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t, loc, cat, locale } = useLang();
  const original = slug ? getArticleBySlug(slug) : undefined;
  const article = original ? loc(original) : undefined;
  const relatedArticles = getRecentArticles(3).map(loc);
  const englishOnly = lang === 'ar' && !!article && !article.translated;
  
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [slug]);
  
  if (!article) {
    return <NotFound />;
  }
  
  const formattedDate = new Date(article.publicationDate).toLocaleDateString(locale, {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
  
  const categoryName = cat(article.category);
  
  return (
    <MainLayout>
      <article className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <Link to={`/category/${article.category}`}>
            <span className="text-sm font-medium hover:underline">
              {categoryName}
            </span>
          </Link>
          
          {englishOnly && (
            <div className="bg-secondary rounded-md px-4 py-3 text-sm mt-4 flex items-center gap-2">
              <Languages className="h-4 w-4 shrink-0" /> {t('article.notTranslated')}
            </div>
          )}

          <h1 className="text-4xl font-bold mt-2 mb-4" dir={englishOnly ? 'ltr' : undefined}>{article.title}</h1>

          <PathBanner slug={article.slug} />
          
          <p className="text-xl text-muted-foreground mb-6" dir={englishOnly ? 'ltr' : undefined}>{article.excerpt}</p>
          
          <div className="text-sm text-muted-foreground mb-8 flex items-center gap-4">
            <span>{t('article.published', { date: formattedDate })}</span>
            <span className="flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" />
              {t('article.views', { n: formatViews(article.views) })}
            </span>
          </div>
          
          {article.image && (
            <div className="mb-8">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-auto rounded-md"
                loading="lazy"
              />
            </div>
          )}
          
          {lang === 'ar' && article.translated && !article.reviewed && (
            <p className="text-xs text-muted-foreground border rounded-md px-3 py-2 mb-6 flex items-center gap-2">
              <Languages className="h-4 w-4 shrink-0" /> {t('article.aiLabel')}
            </p>
          )}

          <div className="prose prose-lg max-w-none article-content" dir={englishOnly ? 'ltr' : undefined} lang={englishOnly ? 'en' : undefined}>
            <ReactMarkdown>{article.content}</ReactMarkdown>
          </div>

          <PathFooter slug={article.slug} />
        </div>
        
        <Separator className="my-12" />
        
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">{t('article.moreArticles')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedArticles.slice(0, 3).map((relatedArticle) => (
              <div key={relatedArticle.id}>
                <Link to={`/article/${relatedArticle.slug}`}>
                  <div className="relative h-48 w-full mb-4">
                    <img 
                      src={relatedArticle.image} 
                      alt={relatedArticle.title} 
                      className="h-full w-full object-cover"
                    />
                  </div>
                </Link>
                <Link to={`/category/${relatedArticle.category}`}>
                  <span className="text-sm font-medium hover:underline">
                    {cat(relatedArticle.category)}
                  </span>
                </Link>
                <Link to={`/article/${relatedArticle.slug}`}>
                  <h3 className="text-lg font-bold mt-2 hover:text-primary/80">
                    {relatedArticle.title}
                  </h3>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </article>
    </MainLayout>
  );
};

export default ArticlePage;
