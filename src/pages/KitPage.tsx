import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import MainLayout from '@/components/MainLayout';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { getPath } from '@/data/learning-paths';
import { getArticleBySlug } from '@/data/generated-articles';
import { classroomKit, KitLesson } from '@/data/classroom-kit';
import { classroomKitAr } from '@/i18n/classroom-ar';
import { useLang } from '@/i18n/LanguageContext';
import { Printer, GraduationCap, Clock, BookOpen } from 'lucide-react';
import { NotFound } from './NotFound';

const SITE = 'moneymindset.live';

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-8">
    <h2 className="text-xl font-bold mb-3 border-b pb-1 break-after-avoid">{title}</h2>
    {children}
  </section>
);

const KitPage = () => {
  const { pathId } = useParams<{ pathId: string }>();
  const [params, setParams] = useSearchParams();
  const view = params.get('view') === 'student' ? 'student' : 'teacher';
  const [showAnswers, setShowAnswers] = useState(true);
  const { t, pt, loc, lang } = useLang();

  const path = pathId ? getPath(pathId) : undefined;
  const kit: KitLesson | undefined = pathId ? (lang === 'ar' ? classroomKitAr : classroomKit)[pathId] : undefined;
  if (!path || !kit) return <NotFound />;

  const text = pt(path);
  const readings = path.articles.map(s => getArticleBySlug(s)).filter(Boolean).map(a => loc(a!));
  // Arabic: 3–10 takes the plural "دقائق", 11+ takes "دقيقة".
  const mins = (n: number) => (lang === 'ar' ? `${n} ${n <= 10 ? 'دقائق' : 'دقيقة'}` : t('kit.min', { n }));

  const setView = (v: 'teacher' | 'student') => setParams(v === 'student' ? { view: 'student' } : {}, { replace: true });

  const ReadingList = ({ compact }: { compact?: boolean }) => (
    <ol className={`list-decimal ps-5 space-y-1 ${compact ? 'text-sm' : ''}`}>
      {readings.map(a => (
        <li key={a.slug}>
          <Link to={`/article/${a.slug}`} className="font-medium hover:underline" dir={lang === 'ar' && !a.translated ? 'ltr' : undefined}>{a.title}</Link>
          <div className="text-xs text-muted-foreground break-all" dir="ltr" style={{ textAlign: lang === 'ar' ? 'right' : 'left' }}>{SITE}/#/article/{a.slug}</div>
        </li>
      ))}
    </ol>
  );

  const Lines = ({ n }: { n: number }) => (
    <div className="mt-2 space-y-6" aria-hidden>
      {Array.from({ length: n }).map((_, i) => <div key={i} className="border-b border-dashed border-muted-foreground/50 h-1" />)}
    </div>
  );

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8 max-w-3xl print:max-w-none print:p-0">
        <div className="print:hidden">
          <Link to="/teach" className="text-sm font-medium hover:underline">{t('kit.back')}</Link>
        </div>

        <header className="mt-2 mb-6">
          <div className="text-sm font-medium text-muted-foreground">{t('nav.classroomKit')} · MoneyMindset</div>
          <h1 className="text-4xl font-bold mt-1 print:text-3xl">{text.title}{view === 'student' ? ` · ${t('kit.worksheet')}` : ''}</h1>
          {view === 'teacher' && (
            <div className="text-sm text-muted-foreground mt-3 flex flex-wrap gap-x-4 gap-y-1">
              <span className="flex items-center gap-1"><GraduationCap className="h-4 w-4" /> {kit.grades}</span>
              <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {t('teach.minutes', { n: kit.minutes })}</span>
              <span className="flex items-center gap-1"><BookOpen className="h-4 w-4" /> {t('teach.readings', { n: readings.length })}</span>
            </div>
          )}
        </header>

        {/* Controls (not printed) */}
        <div className="print:hidden border rounded-md p-4 mb-8 flex flex-wrap items-center gap-4">
          <div className="inline-flex rounded-md border p-1" role="tablist">
            {(['teacher', 'student'] as const).map(v => (
              <button key={v} role="tab" aria-selected={view === v} onClick={() => setView(v)}
                className={`px-3 py-1.5 text-sm font-medium rounded ${view === v ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'}`}>
                {v === 'teacher' ? t('kit.teacherGuide') : t('kit.studentSheet')}
              </button>
            ))}
          </div>
          {view === 'teacher' && (
            <label className="flex items-center gap-2 text-sm font-medium">
              <Switch checked={showAnswers} onCheckedChange={setShowAnswers} /> {t('kit.showAnswers')}
            </label>
          )}
          <Button variant="outline" onClick={() => window.print()} className="ms-auto"><Printer className="h-4 w-4 me-2" /> {t('kit.print')}</Button>
          <p className="w-full text-xs text-muted-foreground">{t('kit.printHint')}</p>
        </div>

        {view === 'teacher' ? (
          <>
            <Section title={t('kit.bigQuestion')}>
              <p className="text-lg">{kit.bigQuestion}</p>
            </Section>

            <Section title={t('kit.objectives')}>
              <ul className="list-disc ps-5 space-y-1">{kit.objectives.map(o => <li key={o}>{o}</li>)}</ul>
            </Section>

            <Section title={t('kit.beforeClass')}>
              <ReadingList />
            </Section>

            <Section title={t('kit.vocab')}>
              <dl className="grid grid-cols-1 sm:grid-cols-[minmax(0,12rem)_1fr] gap-x-4 gap-y-2 text-sm">
                {kit.vocab.map(v => (
                  <div key={v.term} className="contents">
                    <dt className="font-bold">{v.term}</dt>
                    <dd className="text-muted-foreground mb-2 sm:mb-0">{v.def}</dd>
                  </div>
                ))}
              </dl>
            </Section>

            <Section title={t('kit.flow')}>
              <ol className="space-y-3">
                {kit.flow.map((f, i) => (
                  <li key={i} className="flex gap-4 break-inside-avoid">
                    <span className="shrink-0 w-20 text-sm font-bold tabular-nums">{mins(f.minutes)}</span>
                    <div>
                      <div className="font-bold">{f.title}</div>
                      <p className="text-sm text-muted-foreground">{f.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Section>

            <Section title={`${t('kit.activity')}: ${kit.activity.title}`}>
              <p className="mb-3">{kit.activity.intro}</p>
              <ol className="list-decimal ps-5 space-y-1">{kit.activity.steps.map(s => <li key={s}>{s}</li>)}</ol>
            </Section>

            <Section title={t('kit.discussion')}>
              <ul className="list-disc ps-5 space-y-1">{kit.discussion.map(d => <li key={d}>{d}</li>)}</ul>
            </Section>

            <Section title={showAnswers ? `${t('kit.worksheet')} + ${t('kit.answers')}` : t('kit.worksheet')}>
              <ol className="space-y-4">
                {kit.worksheet.map((w, i) => (
                  <li key={i} className="break-inside-avoid">
                    <div className="flex gap-2"><span className="font-bold tabular-nums">{i + 1}.</span><span>{w.q}</span></div>
                    {showAnswers && (
                      <div className="mt-1 ms-6 text-sm bg-secondary rounded p-2 print:bg-transparent print:border print:border-muted-foreground/40">
                        <span className="font-bold">{t('kit.answer')}: </span>{w.answer}
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </Section>

            <Section title={t('kit.exitTicket')}>
              <ol className="list-decimal ps-5 space-y-1">{kit.exitTicket.map(e => <li key={e}>{e}</li>)}</ol>
            </Section>

            <Section title={t('kit.extension')}>
              <p>{kit.extension}</p>
            </Section>
          </>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-4 text-sm mb-6">
              {(['kit.name', 'kit.class', 'kit.date'] as const).map(k => (
                <div key={k} className="flex items-end gap-2"><span className="font-medium">{t(k)}:</span><span className="flex-1 border-b border-foreground/60 h-5" /></div>
              ))}
            </div>

            <div className="border rounded-md p-4 mb-6">
              <div className="font-bold mb-2">{t('kit.readFirst')}</div>
              <ReadingList compact />
            </div>

            <div className="mb-6 break-inside-avoid">
              <div className="font-bold mb-2">{t('kit.vocab')}</div>
              <div className="flex flex-wrap gap-2">
                {kit.vocab.map(v => <span key={v.term} className="border rounded px-2 py-0.5 text-sm">{v.term}</span>)}
              </div>
            </div>

            <p className="text-sm text-muted-foreground mb-4">{t('kit.showWork')}</p>
            <ol className="space-y-6 mb-8">
              {kit.worksheet.map((w, i) => (
                <li key={i} className="break-inside-avoid">
                  <div className="flex gap-2"><span className="font-bold tabular-nums">{i + 1}.</span><span>{w.q}</span></div>
                  <Lines n={w.lines + 1} />
                </li>
              ))}
            </ol>

            <div className="border-2 border-dashed rounded-md p-4 break-inside-avoid">
              <div className="font-bold mb-2">{t('kit.exitTicket')}</div>
              <ol className="space-y-4">
                {kit.exitTicket.map((e, i) => (
                  <li key={i}>
                    <div>{i + 1}. {e}</div>
                    <Lines n={1} />
                  </li>
                ))}
              </ol>
            </div>
          </>
        )}

        <div className="hidden print:block text-xs text-muted-foreground mt-8 text-center">{t('kit.footer')}</div>
      </div>
    </MainLayout>
  );
};

export default KitPage;
