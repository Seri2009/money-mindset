import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { challengeIndexForDate, challenges } from '@/data/challenges';
import { useLang } from '@/i18n/LanguageContext';
import type { UiKey } from '@/i18n/ui';
import { getArticleBySlug } from '@/data/generated-articles';
import { useChallengeDays, todayKey, currentStreak } from '@/lib/progress';
import { Flame, CheckCircle2, Target } from 'lucide-react';

export const useTodayChallenge = () => {
  const [days, setDays] = useChallengeDays();
  const today = todayKey();
  const { ct } = useLang();
  const index = challengeIndexForDate(today);
  const base = challenges[index];
  const challenge = { ...base, ...ct(base, index) };
  const doneToday = days.includes(today);
  const streak = currentStreak(days);
  const toggle = () => setDays(doneToday ? days.filter(d => d !== today) : [...days, today]);
  return { challenge, doneToday, streak, toggle, days };
};

export const ChallengeLink = ({ article, to }: { article?: string; to?: string }) => {
  const { t, loc } = useLang();
  if (to) return <Link to={to} className="text-sm font-medium underline">{t('ch.goThere')}</Link>;
  const a = article ? getArticleBySlug(article) : undefined;
  if (!a) return null;
  return <Link to={`/article/${a.slug}`} className="text-sm font-medium underline">{t('ch.learnWhy', { title: loc(a).title })}</Link>;
};

/** Compact version for the homepage. */
const DailyChallengeCard = () => {
  const { challenge, doneToday, streak, toggle } = useTodayChallenge();
  const { t } = useLang();
  return (
    <section className="container mx-auto px-4 mt-12">
      <div className="border-2 border-primary rounded-md p-6 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-center">
        <div>
          <div className="flex flex-wrap items-center gap-3 text-sm font-medium">
            <span className="flex items-center gap-1"><Target className="h-4 w-4" /> {t('ch.today')}</span>
            <span className="text-muted-foreground">· {t(`type.${challenge.type}` as UiKey)}</span>
          </div>
          <h2 className="text-2xl font-bold mt-2">{challenge.title}</h2>
          <p className="text-muted-foreground mt-1">{challenge.detail}</p>
          <div className="mt-2"><ChallengeLink article={challenge.article} to={challenge.to} /></div>
        </div>
        <div className="flex md:flex-col items-center gap-4 md:min-w-[180px]">
          <div className="text-center">
            <div className="text-3xl font-bold tabular-nums flex items-center justify-center gap-1">
              <Flame className={`h-7 w-7 ${streak > 0 ? 'text-orange-500' : 'text-muted-foreground'}`} />{streak}
            </div>
            <div className="text-xs text-muted-foreground">{t('ch.streak')}</div>
          </div>
          <Button onClick={toggle} variant={doneToday ? 'outline' : 'default'} className="md:w-full">
            {doneToday ? <><CheckCircle2 className="h-4 w-4 me-2 text-green-700" /> {t('ch.done')}</> : t('ch.didIt')}
          </Button>
          <Link to="/challenge" className="text-xs text-muted-foreground underline">{t('ch.history')}</Link>
        </div>
      </div>
    </section>
  );
};

export default DailyChallengeCard;
