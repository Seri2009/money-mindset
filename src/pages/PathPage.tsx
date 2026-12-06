import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import MainLayout from '@/components/MainLayout';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getPath } from '@/data/learning-paths';
import { getArticleBySlug } from '@/data/generated-articles';
import { useReadArticles, useStoredState } from '@/lib/progress';
import { CheckCircle2, Circle, Award, Printer, ArrowRight, GraduationCap } from 'lucide-react';
import { NotFound } from './NotFound';
import { useLang } from '@/i18n/LanguageContext';

const PathPage = () => {
  const { pathId } = useParams<{ pathId: string }>();
  const path = pathId ? getPath(pathId) : undefined;
  const [read, setRead] = useReadArticles();
  const [name, setName] = useStoredState<string>('mm-certificate-name', '');
  const [finishedOn, setFinishedOn] = useStoredState<Record<string, string>>('mm-path-finished', {});
  const { t, pt, loc, locale, lang } = useLang();

  const readSet = new Set(read);
  const isComplete = !!path && path.articles.every(a => readSet.has(a));
  useEffect(() => {
    // remember the first time this path was completed (for the certificate date)
    if (path && isComplete && !finishedOn[path.id]) setFinishedOn({ ...finishedOn, [path.id]: new Date().toISOString() });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isComplete, path?.id]);

  if (!path) return <NotFound />;
  const lessons = path.articles.map(s => getArticleBySlug(s)).filter(Boolean).map(a => loc(a!));
  const text = pt(path);
  const done = path.articles.filter(a => readSet.has(a)).length;
  const total = path.articles.length;
  const complete = done === total;
  const next = path.articles.find(a => !readSet.has(a));

  const finishedDate = new Date(finishedOn[path.id] ?? Date.now()).toLocaleDateString(locale, { month: 'long', day: 'numeric', year: 'numeric' });

  const toggle = (slug: string) =>
    setRead(readSet.has(slug) ? read.filter(s => s !== slug) : [...read, slug]);

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Link to="/learn" className="text-sm font-medium hover:underline">{t('pathPage.back')}</Link>
        <h1 className="text-4xl font-bold mt-2 mb-3">{text.title}</h1>
        <p className="text-xl text-muted-foreground mb-6">{text.description}</p>

        <div className="border rounded-md p-5 mb-8 print:hidden">
          <div className="flex justify-between text-sm mb-2">
            <span className="font-medium">{complete ? t('pathPage.complete') : t('pathPage.next', { n: done + 1, total })}</span>
            <span className="text-muted-foreground tabular-nums">{Math.round((done / total) * 100)}%</span>
          </div>
          <Progress value={(done / total) * 100} className="h-2" />
          {next && (
            <Link to={`/article/${next}?path=${path.id}`}>
              <Button className="mt-4">{done === 0 ? t('pathPage.start') : t('pathPage.continue', { n: done + 1 })} <ArrowRight className="h-4 w-4 ms-2 rtl:rotate-180" /></Button>
            </Link>
          )}
        </div>

        <ol className="space-y-3 mb-10 print:hidden">
          {lessons.map((a, i) => {
            const isRead = readSet.has(a!.slug);
            return (
              <li key={a!.slug} className="flex items-center gap-4 border rounded-md p-3">
                <button onClick={() => toggle(a!.slug)} aria-label={isRead ? t('pathPage.markUnread') : t('pathPage.markRead')} className="shrink-0">
                  {isRead ? <CheckCircle2 className="h-6 w-6 text-green-700" /> : <Circle className="h-6 w-6 text-muted-foreground" />}
                </button>
                {a!.image && <img src={a!.image} alt="" className="h-14 w-20 object-cover rounded hidden sm:block" loading="lazy" />}
                <div className="min-w-0">
                  <div className="text-xs text-muted-foreground">{t('pathPage.lesson', { n: i + 1 })}</div>
                  <Link to={`/article/${a!.slug}?path=${path.id}`} className="font-bold hover:text-primary/80" dir={lang === 'ar' && !a!.translated ? 'ltr' : undefined}>{a!.title}</Link>
                </div>
              </li>
            );
          })}
        </ol>

        {path.practice && (
          <div className="bg-secondary rounded-md p-5 mb-10 print:hidden">
            <div className="text-sm font-medium">{t('pathPage.practice')}</div>
            <div className="text-lg font-bold">{text.practiceLabel}</div>
            <p className="text-sm text-muted-foreground mb-3">{text.practiceText}</p>
            <Link to={path.practice.to}><Button variant="outline">{t('pathPage.tryIt')} <ArrowRight className="h-4 w-4 ms-2 rtl:rotate-180" /></Button></Link>
          </div>
        )}

        <Link to={`/teach/${path.id}`} className="print:hidden mb-10 flex items-center gap-2 text-sm font-medium hover:underline">
          <GraduationCap className="h-4 w-4" /> {t('teach.ctaPath')} {lang === 'ar' ? '←' : '→'}
        </Link>

        {complete && (
          <section>
            <h2 className="text-2xl font-bold mb-3 print:hidden flex items-center gap-2"><Award className="h-6 w-6" /> {t('pathPage.certificate')}</h2>
            <div className="flex flex-wrap gap-3 mb-4 print:hidden">
              <Input value={name} onChange={e => setName(e.target.value)} placeholder={t('pathPage.namePlaceholder')} className="max-w-xs" />
              <Button variant="outline" onClick={() => window.print()}><Printer className="h-4 w-4 me-2" /> {t('pathPage.print')}</Button>
            </div>
            <div className="border-4 border-double border-primary rounded-md p-10 text-center bg-background">
              <div className="text-sm tracking-wide text-muted-foreground">MoneyMindset</div>
              <div className="text-sm mt-6">{t('cert.title')}</div>
              <div className="text-3xl font-bold mt-4">{name || t('cert.yourName')}</div>
              <div className="text-sm text-muted-foreground mt-4">{t('cert.completed')}</div>
              <div className="text-2xl font-bold mt-2">{text.title}</div>
              <div className="text-sm text-muted-foreground mt-2">{t('cert.lessons', { n: total, date: finishedDate })}</div>
              <div className="text-xs text-muted-foreground mt-8">moneymindset.live</div>
            </div>
          </section>
        )}
      </div>
    </MainLayout>
  );
};

export default PathPage;
