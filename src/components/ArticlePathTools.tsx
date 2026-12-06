import { useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { pathsForArticle, getPath, LearningPath } from '@/data/learning-paths';
import { getArticleBySlug } from '@/data/generated-articles';
import { useReadArticles } from '@/lib/progress';
import { Button } from '@/components/ui/button';
import { BookOpen, CheckCircle2, ArrowRight } from 'lucide-react';
import { useLang } from '@/i18n/LanguageContext';

const usePathFor = (slug: string): LearningPath | undefined => {
  const [params] = useSearchParams();
  const fromUrl = params.get('path');
  const chosen = fromUrl ? getPath(fromUrl) : undefined;
  if (chosen && chosen.articles.includes(slug)) return chosen;
  return pathsForArticle(slug)[0];
};

/** Small line under the title: "Lesson 3 of 8 in Investing 101". */
export const PathBanner = ({ slug }: { slug: string }) => {
  const path = usePathFor(slug);
  const { t, pt } = useLang();
  if (!path) return null;
  const n = path.articles.indexOf(slug) + 1;
  return (
    <Link to={`/learn/${path.id}`}
      className="inline-flex items-center gap-2 text-sm bg-secondary rounded-full px-3 py-1 mb-6 hover:bg-secondary/70">
      <BookOpen className="h-4 w-4" />
      {t('path.lessonOf', { n, total: path.articles.length })} <span className="font-medium">{pt(path).title}</span>
    </Link>
  );
};

/** Goes at the end of the article: marks it read once the reader gets there, and offers the next lesson. */
export const PathFooter = ({ slug }: { slug: string }) => {
  const path = usePathFor(slug);
  const { t, pt, loc } = useLang();
  const [read, setRead] = useReadArticles();
  const ref = useRef<HTMLDivElement>(null);
  const isRead = read.includes(slug);

  useEffect(() => {
    const el = ref.current;
    if (!el || isRead) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setRead([...new Set([...read, slug])]); io.disconnect(); }
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [slug, isRead, read, setRead]);

  if (!path) return <div ref={ref} />;
  const i = path.articles.indexOf(slug);
  const nextSlug = path.articles[i + 1];
  const next = nextSlug ? getArticleBySlug(nextSlug) : undefined;
  const done = path.articles.filter(a => a === slug || read.includes(a)).length;

  return (
    <div ref={ref} className="border rounded-md p-5 mt-10">
      <div className="flex items-center gap-2 text-sm font-medium">
        <CheckCircle2 className="h-4 w-4 text-green-700" />
        {t('path.lessonComplete', { n: i + 1, done, total: path.articles.length, path: pt(path).title })}
      </div>
      {next ? (
        <>
          <div className="text-sm text-muted-foreground mt-3">{t('path.nextLesson')}</div>
          <Link to={`/article/${next.slug}?path=${path.id}`} className="text-lg font-bold hover:text-primary/80">{loc(next).title}</Link>
          <div className="mt-3">
            <Link to={`/article/${next.slug}?path=${path.id}`}><Button>{t('path.nextLesson')} <ArrowRight className="h-4 w-4 ms-2 rtl:rotate-180" /></Button></Link>
          </div>
        </>
      ) : (
        <div className="mt-3">
          <p className="text-sm text-muted-foreground mb-3">{t('path.lastLesson')}</p>
          <Link to={`/learn/${path.id}`}><Button>{t('path.seeCertificate')} <ArrowRight className="h-4 w-4 ms-2 rtl:rotate-180" /></Button></Link>
        </div>
      )}
    </div>
  );
};
