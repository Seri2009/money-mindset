import MainLayout from '@/components/MainLayout';
import { Button } from '@/components/ui/button';
import { useTodayChallenge, ChallengeLink } from '@/components/DailyChallengeCard';
import { challengeIndexForDate, challenges } from '@/data/challenges';
import { useLang } from '@/i18n/LanguageContext';
import type { UiKey } from '@/i18n/ui';
import { todayKey, addDays, bestStreak } from '@/lib/progress';
import { Flame, CheckCircle2, Trophy, CalendarDays } from 'lucide-react';

const MILESTONES = [3, 7, 14, 30, 50, 100];

const ChallengePage = () => {
  const { challenge, doneToday, streak, toggle, days } = useTodayChallenge();
  const today = todayKey();
  const { t, ct, locale } = useLang();
  const titleFor = (d: string) => { const i = challengeIndexForDate(d); return ct(challenges[i], i).title; };
  const best = Math.max(bestStreak(days), streak);
  const set = new Set(days);
  const last28 = Array.from({ length: 28 }, (_, i) => addDays(today, i - 27));
  const nextMilestone = MILESTONES.find(m => m > streak);
  const recent = [...set].sort().reverse().slice(0, 10);

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <span className="text-sm font-medium">{t('ch.kicker')}</span>
        <h1 className="text-4xl font-bold mt-2 mb-3">{t('ch.title')}</h1>
        <p className="text-xl text-muted-foreground mb-8">{t('ch.intro')}</p>

        <div className="border-2 border-primary rounded-md p-6 mb-8">
          <div className="text-sm font-medium text-muted-foreground">
            {new Date().toLocaleDateString(locale, { weekday: 'long', month: 'long', day: 'numeric' })} · {t(`type.${challenge.type}` as UiKey)}
          </div>
          <h2 className="text-3xl font-bold mt-2">{challenge.title}</h2>
          <p className="text-lg text-muted-foreground mt-2">{challenge.detail}</p>
          <div className="mt-3"><ChallengeLink article={challenge.article} to={challenge.to} /></div>
          <Button size="lg" onClick={toggle} variant={doneToday ? 'outline' : 'default'} className="mt-5">
            {doneToday ? <><CheckCircle2 className="h-5 w-5 me-2 text-green-700" /> {t('ch.doneUndo')}</> : t('ch.didIt')}
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="border rounded-md p-4 text-center">
            <Flame className={`h-6 w-6 mx-auto ${streak ? 'text-orange-500' : 'text-muted-foreground'}`} />
            <div className="text-3xl font-bold tabular-nums mt-1">{streak}</div>
            <div className="text-xs text-muted-foreground">{t('ch.current')}</div>
          </div>
          <div className="border rounded-md p-4 text-center">
            <Trophy className="h-6 w-6 mx-auto text-amber-500" />
            <div className="text-3xl font-bold tabular-nums mt-1">{best}</div>
            <div className="text-xs text-muted-foreground">{t('ch.best')}</div>
          </div>
          <div className="border rounded-md p-4 text-center">
            <CheckCircle2 className="h-6 w-6 mx-auto text-green-700" />
            <div className="text-3xl font-bold tabular-nums mt-1">{set.size}</div>
            <div className="text-xs text-muted-foreground">{t('ch.total')}</div>
          </div>
        </div>

        {nextMilestone && (
          <p className="text-sm mb-8 font-medium">{t('ch.toMilestone', { n: nextMilestone - streak, m: nextMilestone })}</p>
        )}

        <h2 className="text-xl font-bold mb-3 flex items-center gap-2"><CalendarDays className="h-5 w-5" /> {t('ch.last4')}</h2>
        <div className="grid grid-cols-7 gap-2 mb-10 max-w-md">
          {last28.map(d => (
            <div key={d} title={d}
              className={`aspect-square rounded flex items-center justify-center text-xs tabular-nums
                ${set.has(d) ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'}
                ${d === today ? 'ring-2 ring-orange-500' : ''}`}>
              {Number(d.slice(8))}
            </div>
          ))}
        </div>

        {recent.length > 0 && (
          <>
            <h2 className="text-xl font-bold mb-3">{t('ch.recent')}</h2>
            <ul className="divide-y border-y mb-6">
              {recent.map(d => (
                <li key={d} className="py-3 flex justify-between gap-4 text-sm">
                  <span className="font-medium">{titleFor(d)}</span>
                  <span className="text-muted-foreground tabular-nums whitespace-nowrap">{d}</span>
                </li>
              ))}
            </ul>
          </>
        )}
        <p className="text-xs text-muted-foreground">{t('ch.saved')}</p>
      </div>
    </MainLayout>
  );
};

export default ChallengePage;
