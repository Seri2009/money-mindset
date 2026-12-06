import { Link } from 'react-router-dom';
import MainLayout from '@/components/MainLayout';
import { Progress } from '@/components/ui/progress';
import { learningPaths } from '@/data/learning-paths';
import { getArticleBySlug } from '@/data/generated-articles';
import { useReadArticles } from '@/lib/progress';
import { useLang } from '@/i18n/LanguageContext';
import type { UiKey } from '@/i18n/ui';
import { CheckCircle2, BookOpen, Award, Languages, GraduationCap } from 'lucide-react';

const LearnPage = () => {
  const [read] = useReadArticles();
  const { t, pt, lang, isTranslated, fwd } = useLang();
  const readSet = new Set(read);
  const completedPaths = learningPaths.filter(p => p.articles.every(a => readSet.has(a))).length;
  const fullyArabic = (ids: string[]) => ids.every(isTranslated);
  // Arabic edition: fully translated paths first.
  const paths = lang === 'ar'
    ? [...learningPaths.filter(p => fullyArabic(p.articles)), ...learningPaths.filter(p => !fullyArabic(p.articles))]
    : learningPaths;

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <span className="text-sm font-medium">{t('learn.kicker')}</span>
        <h1 className="text-4xl font-bold mt-2 mb-3">{t('learn.title')}</h1>
        <p className="text-xl text-muted-foreground mb-4 max-w-3xl">{t('learn.intro')}</p>
        <p className="text-sm text-muted-foreground mb-8 flex items-center gap-2">
          <Award className="h-4 w-4" />
          {t('learn.completed', { done: completedPaths, total: learningPaths.length })}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {paths.map(p => {
            const done = p.articles.filter(a => readSet.has(a)).length;
            const total = p.articles.length;
            const cover = getArticleBySlug(p.articles[0])?.image;
            const status = done === total ? t('learn.statusDone') : done > 0 ? t('learn.statusContinue') : t('learn.statusStart');
            const text = pt(p);
            return (
              <Link key={p.id} to={`/learn/${p.id}`} className="group border rounded-md overflow-hidden hover:shadow-md transition-shadow flex flex-col">
                {cover && <img src={cover} alt="" className="h-40 w-full object-cover" loading="lazy" />}
                <div className="p-5 flex flex-col flex-1">
                  <div className="text-xs font-medium text-muted-foreground flex flex-wrap items-center gap-2">
                    <span>{t(`level.${p.level}` as UiKey)}</span><span>·</span>
                    <span className="flex items-center gap-1"><BookOpen className="h-3 w-3" /> {t('learn.lessons', { n: total })}</span>
                    {lang === 'ar' && fullyArabic(p.articles) && (
                      <span className="flex items-center gap-1 text-foreground"><Languages className="h-3 w-3" /> {t('learn.arabicAvailable')}</span>
                    )}
                  </div>
                  <h2 className="text-xl font-bold mt-1 group-hover:text-primary/80">{text.title}</h2>
                  <p className="text-sm text-muted-foreground mt-1 flex-1">{text.tagline}</p>
                  <div className="mt-4">
                    <Progress value={(done / total) * 100} className="h-2" />
                    <div className="flex justify-between items-center mt-2 text-sm">
                      <span className="text-muted-foreground tabular-nums">{t('learn.read', { done, total })}</span>
                      <span className="font-medium flex items-center gap-1">
                        {done === total && <CheckCircle2 className="h-4 w-4 text-green-700" />}{status} {fwd}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <Link to="/teach" className="mt-10 flex items-center gap-4 bg-secondary rounded-md p-5 hover:shadow-md transition-shadow">
          <GraduationCap className="h-8 w-8 shrink-0" />
          <div className="flex-1">
            <div className="font-bold">{t('teach.ctaTitle')}</div>
            <p className="text-sm text-muted-foreground">{t('teach.ctaText')}</p>
          </div>
          <span className="text-sm font-medium whitespace-nowrap">{t('teach.open')} {fwd}</span>
        </Link>
      </div>
    </MainLayout>
  );
};

export default LearnPage;
