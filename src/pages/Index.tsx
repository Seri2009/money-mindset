import React from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '@/components/MainLayout';
import ArticleCard from '@/components/ArticleCard';
import { Separator } from '@/components/ui/separator';
import { getFeaturedArticles, getRecentArticles } from '@/data/generated-articles';
import { formatViews } from '@/types/article';
import { useLang } from '@/i18n/LanguageContext';
import { Eye } from 'lucide-react';
import { useInfiniteScroll } from '@/hooks/use-infinite-scroll';
import DailyChallengeCard from '@/components/DailyChallengeCard';

const Index = () => {
  const { lang, t, loc, cat, isTranslated } = useLang();
  // In the Arabic edition, translated articles come first.
  const arFirst = <T extends { slug: string }>(list: T[]) =>
    lang === 'ar' ? [...list.filter(a => isTranslated(a.slug)), ...list.filter(a => !isTranslated(a.slug))] : list;
  const featuredArticles = arFirst(getFeaturedArticles());
  const allRecentArticles = arFirst(getRecentArticles(100)).slice(0, lang === 'ar' ? 100 : 50); // Get more articles initially
  const { displayItems: recentArticles, hasMore } = useInfiniteScroll(allRecentArticles, 9, 6);

  return (
    <MainLayout>
      {lang === 'ar' && (
        <div className="container mx-auto px-4 mt-6">
          <div className="bg-secondary rounded-md px-4 py-3 text-sm">{t('home.arBanner')}</div>
        </div>
      )}

      {/* Featured section */}
      <section className="container mx-auto px-4 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredArticles.length > 0 && (
            <div>
              <ArticleCard article={featuredArticles[0]} featured={true} />
            </div>
          )}
          
          <div>
            <h2 className="text-xl font-bold mb-4 pb-2 border-b">{t('home.latest')}</h2>
            <div className="space-y-6">
              {allRecentArticles.slice(0, 3).map(loc).map((article) => (
                <div key={article.id} className="pb-6">
                  <Link to={`/category/${article.category}`}>
                    <span className="text-sm font-medium hover:underline">
                      {cat(article.category)}
                    </span>
                  </Link>
                  <Link to={`/article/${article.slug}`}>
                    <h3 className="text-lg font-bold mt-1 hover:text-primary/80" dir={lang === 'ar' && !article.translated ? 'ltr' : undefined}>
                      {article.title}
                    </h3>
                  </Link>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2" dir={lang === 'ar' && !article.translated ? 'ltr' : undefined}>
                    {article.excerpt}
                  </p>
                  <span className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    {formatViews(article.views)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <DailyChallengeCard />
      
      <Separator className="my-12" />
      
      {/* More articles */}
      <section className="container mx-auto px-4 mb-12">
        <h2 className="text-2xl font-bold mb-6">{t('home.more')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recentArticles.map(loc).map((article) => (
            <div key={article.id}>
              <Link to={`/article/${article.slug}`}>
                <div className="relative h-48 w-full mb-4">
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    className="h-full w-full object-cover" 
                    loading="lazy"
                  />
                </div>
              </Link>
              <Link to={`/category/${article.category}`}>
                <span className="text-sm font-medium hover:underline">
                  {cat(article.category)}
                </span>
              </Link>
              <Link to={`/article/${article.slug}`}>
                <h3 className="text-lg font-bold mt-2 hover:text-primary/80" dir={lang === 'ar' && !article.translated ? 'ltr' : undefined}>
                  {article.title}
                </h3>
              </Link>
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2" dir={lang === 'ar' && !article.translated ? 'ltr' : undefined}>
                {article.excerpt}
              </p>
              <span className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <Eye className="h-3 w-3" />
                {formatViews(article.views)}
              </span>
            </div>
          ))}
        </div>
        {hasMore && (
          <div className="text-center mt-8 text-muted-foreground">
            {t('home.scroll')}
          </div>
        )}
      </section>
    </MainLayout>
  );
};

export default Index;
