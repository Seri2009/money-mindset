import { Link } from 'react-router-dom';
import MainLayout from '@/components/MainLayout';
import { learningPaths } from '@/data/learning-paths';
import { getArticleBySlug } from '@/data/generated-articles';
import { classroomKit } from '@/data/classroom-kit';
import { classroomKitAr } from '@/i18n/classroom-ar';
import { useLang } from '@/i18n/LanguageContext';
import { ClipboardList, FileText, KeyRound, Clock, BookOpen, GraduationCap } from 'lucide-react';

const TeachPage = () => {
  const { t, pt, lang, fwd } = useLang();
  const kits = lang === 'ar' ? classroomKitAr : classroomKit;

  const included = [
    { icon: ClipboardList, title: t('teach.inc1'), text: t('teach.inc1d') },
    { icon: FileText, title: t('teach.inc2'), text: t('teach.inc2d') },
    { icon: KeyRound, title: t('teach.inc3'), text: t('teach.inc3d') },
  ];

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <span className="text-sm font-medium">{t('teach.kicker')}</span>
        <h1 className="text-4xl font-bold mt-2 mb-3">{t('teach.title')}</h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-3xl">{t('teach.intro')}</p>

        <h2 className="text-2xl font-bold mb-4">{t('teach.includedTitle')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {included.map(({ icon: Icon, title, text }) => (
            <div key={title} className="border rounded-md p-5">
              <Icon className="h-6 w-6 mb-3" />
              <div className="font-bold mb-1">{title}</div>
              <p className="text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">{t('teach.choose')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {learningPaths.map(p => {
            const kit = kits[p.id];
            if (!kit) return null;
            const cover = getArticleBySlug(p.articles[0])?.image;
            const text = pt(p);
            return (
              <Link key={p.id} to={`/teach/${p.id}`} className="group border rounded-md overflow-hidden hover:shadow-md transition-shadow flex flex-col">
                {cover && <img src={cover} alt="" className="h-36 w-full object-cover" loading="lazy" />}
                <div className="p-5 flex flex-col flex-1">
                  <div className="text-xs font-medium text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="flex items-center gap-1"><GraduationCap className="h-3 w-3" /> {kit.grades}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {t('teach.minutes', { n: kit.minutes })}</span>
                    <span className="flex items-center gap-1"><BookOpen className="h-3 w-3" /> {t('teach.readings', { n: p.articles.length })}</span>
                  </div>
                  <h3 className="text-xl font-bold mt-2 group-hover:text-primary/80">{text.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1 flex-1">{kit.bigQuestion}</p>
                  <span className="mt-4 text-sm font-medium">{t('teach.open')} {fwd}</span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-secondary rounded-md p-6">
            <h2 className="text-xl font-bold mb-3">{t('teach.howTitle')}</h2>
            <ol className="space-y-2 text-sm list-decimal ps-5">
              <li>{t('teach.how1')}</li>
              <li>{t('teach.how2')}</li>
              <li>{t('teach.how3')}</li>
              <li>{t('teach.how4')}</li>
            </ol>
          </div>
          <div className="border rounded-md p-6 text-sm text-muted-foreground space-y-3">
            <p>{t('teach.license')}</p>
            <p>{t('teach.languageNote')}</p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default TeachPage;
