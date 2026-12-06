import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '@/components/MainLayout';
import { useLang } from '@/i18n/LanguageContext';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { marketHistory, MARKET_DATA_SOURCE } from '@/data/market-history';
import { marketEvents } from '@/data/market-events';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend,
} from 'recharts';
import { TrendingUp, TrendingDown, Shuffle, RotateCcw, Copy, Check, HelpCircle } from 'lucide-react';

// ---------- data helpers ----------
const monthIndex = new Map(marketHistory.map((r, i) => [r[0], i]));
const FIRST_YEAR = 1975;
const GAME_YEARS = 10;
const LAST_START = (() => {
  // latest start year whose 10-year run ends inside the data
  let y = 2030;
  while (!monthIndex.has(`${y + GAME_YEARS}-01`)) y--;
  return y;
})();

const usd = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const pct = (n: number, digits = 1) => `${n >= 0 ? '+' : ''}${(n * 100).toFixed(digits)}%`;

type Scenario = { id: string; title: string; start: number; blurb: string };
const SCENARIOS: Scenario[] = [
  { id: 'eighties', title: 'Black Monday & the 80s Boom', start: 1985, blurb: 'Ride the 1980s bull market and survive the biggest one-day crash in history.' },
  { id: 'dotcom', title: 'The Dot-Com Rollercoaster', start: 1995, blurb: 'Tech mania sends stocks soaring, then the bubble bursts.' },
  { id: 'lost', title: 'The Lost Decade', start: 2000, blurb: 'Two crashes in ten years. Can you beat the market when the market goes nowhere?' },
  { id: 'crisis', title: 'The 2008 Financial Crisis', start: 2006, blurb: 'Housing boom, Lehman collapse, and one of the strongest recoveries ever.' },
  { id: 'modern', title: 'Pandemic & the AI Boom', start: LAST_START, blurb: 'A pandemic crash, a meme-stock frenzy, inflation, and an AI rally.' },
];

type Alloc = { stocks: number; gold: number }; // cash = 100 - stocks - gold
const PRESETS: { label: string; a: Alloc }[] = [
  { label: 'All in stocks', a: { stocks: 100, gold: 0 } },
  { label: 'Growth', a: { stocks: 80, gold: 10 } },
  { label: 'Balanced', a: { stocks: 60, gold: 20 } },
  { label: 'Careful', a: { stocks: 30, gold: 20 } },
  { label: 'All cash', a: { stocks: 0, gold: 0 } },
];

type YearResult = {
  year: number; alloc: Alloc; startValue: number; endValue: number;
  stocksRet: number; goldRet: number; inflation: number; portfolioRet: number;
};
type Point = { label: string; you: number; sp: number; cash: number };

type Game = {
  start: number; mystery: boolean; monthly: number; title: string;
  value: number; contributed: number; sp: number; cash: number;
  years: YearResult[]; points: Point[];
};

const START_CASH = 10000;

function playYear(g: Game, alloc: Alloc): Game {
  const y = g.start + g.years.length;
  const i0 = monthIndex.get(`${y}-01`)!;
  let st = g.value * alloc.stocks / 100;
  let go = g.value * alloc.gold / 100;
  let ca = g.value - st - go;
  let sp = g.sp, cash = g.cash, contributed = g.contributed;
  const pts: Point[] = [];
  for (let k = 1; k <= 12; k++) {
    const a = marketHistory[i0 + k - 1], b = marketHistory[i0 + k];
    st *= b[1] / a[1];
    go *= b[2] / a[2];
    sp *= b[1] / a[1];
    if (g.monthly > 0) {
      st += g.monthly * alloc.stocks / 100;
      go += g.monthly * alloc.gold / 100;
      ca += g.monthly * (100 - alloc.stocks - alloc.gold) / 100;
      sp += g.monthly; cash += g.monthly; contributed += g.monthly;
    }
    pts.push({ label: b[0], you: st + go + ca, sp, cash });
  }
  const a = marketHistory[i0], b = marketHistory[i0 + 12];
  const end = st + go + ca;
  const added = g.monthly * 12;
  const res: YearResult = {
    year: y, alloc, startValue: g.value, endValue: end,
    stocksRet: b[1] / a[1] - 1, goldRet: b[2] / a[2] - 1, inflation: b[3] / a[3] - 1,
    portfolioRet: (end - added) / g.value - 1, // approximate when adding money monthly
  };
  return { ...g, value: end, sp, cash, contributed, years: [...g.years, res], points: [...g.points, ...pts] };
}

// ---------- page ----------
const SimulatorPage = () => {
  const [game, setGame] = useState<Game | null>(null);
  const [alloc, setAlloc] = useState<Alloc>({ stocks: 60, gold: 20 });
  const [monthly, setMonthly] = useState(0);
  const [customYear, setCustomYear] = useState(1990);
  const [copied, setCopied] = useState(false);
  const { lang, t } = useLang();

  const begin = (start: number, title: string, mystery = false) => {
    setGame({
      start, mystery, monthly, title,
      value: START_CASH, contributed: START_CASH, sp: START_CASH, cash: START_CASH,
      years: [], points: [{ label: `${start}-01`, you: START_CASH, sp: START_CASH, cash: START_CASH }],
    });
    setAlloc({ stocks: 60, gold: 20 });
    window.scrollTo({ top: 0 });
  };
  const randomStart = () => FIRST_YEAR + Math.floor(Math.random() * (LAST_START - FIRST_YEAR + 1));

  const done = game && game.years.length >= GAME_YEARS;
  const yearNo = game ? game.years.length + 1 : 0;
  const cashPct = 100 - alloc.stocks - alloc.gold;
  const last = game?.years[game.years.length - 1];

  const setStocks = (s: number) => setAlloc(a => ({ stocks: s, gold: Math.min(a.gold, 100 - s) }));
  const setGold = (gv: number) => setAlloc(a => ({ stocks: a.stocks, gold: Math.min(gv, 100 - a.stocks) }));

  return (
    <MainLayout>
      {lang === 'ar' && (
        <div className="container mx-auto px-4 mt-6 max-w-5xl">
          <div className="bg-secondary rounded-md px-4 py-3 text-sm">{t('sim.arabicNote')}</div>
        </div>
      )}
      <div className="container mx-auto px-4 py-8 max-w-5xl" dir="ltr" lang="en">
        <span className="text-sm font-medium">MoneyMindset Tools</span>
        <h1 className="text-4xl font-bold mt-2 mb-3">Market Time Machine</h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-3xl">
          Travel back in time with {usd(START_CASH)} and invest through ten real years of market history.
          Every return is from actual historical data. You can't see the future, so you can't cheat.
        </p>

        {!game && (
          <Setup
            monthly={monthly} setMonthly={setMonthly}
            customYear={customYear} setCustomYear={setCustomYear}
            onScenario={(s) => begin(s.start, s.title)}
            onMystery={() => begin(randomStart(), 'Mystery Decade', true)}
            onCustom={() => begin(customYear, `${customYear}–${customYear + GAME_YEARS}`)}
          />
        )}

        {game && (
          <div>
            {/* status bar */}
            <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-4 mb-6">
              <div>
                <div className="text-sm text-muted-foreground">
                  {game.title}{!game.mystery || done ? ` · ${game.start}–${game.start + GAME_YEARS}` : ''}
                </div>
                <div className="text-4xl font-bold tabular-nums mt-1">{usd(game.value)}</div>
                <div className="text-sm text-muted-foreground mt-1">
                  {done ? 'Final value' : `Year ${yearNo} of ${GAME_YEARS}`}
                  {game.monthly > 0 && ` · you've put in ${usd(game.contributed)}`}
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={() => { setGame(null); setCopied(false); }}>
                <RotateCcw className="h-4 w-4 mr-2" /> New game
              </Button>
            </div>

            <div className="h-72 w-full mb-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={game.points} margin={{ top: 8, right: 24, left: 8, bottom: 0 }}>
                  <CartesianGrid stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="label" tickFormatter={(l: string) => (game.mystery && !done ? '' : l.slice(0, 4))}
                    interval={23} tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis tickFormatter={(v: number) => `$${Math.round(v / 1000)}k`} width={48}
                    tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip formatter={(v: number) => usd(v)}
                    labelFormatter={(l: string) => (game.mystery && !done ? '' : l)} />
                  {done && <Legend />}
                  <Line name="Your portfolio" dataKey="you" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={false} isAnimationActive={false} />
                  {done && <Line name="100% S&P 500, never touched" dataKey="sp" stroke="#2563eb" strokeDasharray="5 4" dot={false} isAnimationActive={false} />}
                  {done && <Line name="Kept in cash" dataKey="cash" stroke="#94a3b8" strokeDasharray="2 4" dot={false} isAnimationActive={false} />}
                </LineChart>
              </ResponsiveContainer>
            </div>

            {last && !done && <YearRecap r={last} n={game.years.length} mystery={game.mystery} />}

            {!done && (
              <div className="border rounded-md p-5 mt-6">
                <h2 className="text-xl font-bold mb-1">
                  {game.years.length === 0 ? 'How do you want to invest?' : 'Change anything for next year?'}
                </h2>
                <p className="text-sm text-muted-foreground mb-4">
                  Your money is split this way at the start of the year{game.monthly > 0 ? ', and every monthly deposit follows the same split' : ''}.
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {PRESETS.map(p => (
                    <Button key={p.label} size="sm"
                      variant={p.a.stocks === alloc.stocks && p.a.gold === alloc.gold ? 'default' : 'outline'}
                      onClick={() => setAlloc(p.a)}>{p.label}</Button>
                  ))}
                </div>
                <AllocRow label="Stocks (S&P 500)" hint="Highest long-run growth, biggest swings" value={alloc.stocks} onChange={setStocks} max={100} />
                <AllocRow label="Gold" hint="Often holds up in a crisis, but pays no income" value={alloc.gold} onChange={setGold} max={100 - alloc.stocks} />
                <div className="flex justify-between items-center py-3 text-sm">
                  <div><span className="font-medium">Cash</span> <span className="text-muted-foreground">· safe from crashes, but loses value to inflation</span></div>
                  <span className="font-bold tabular-nums w-12 text-right">{cashPct}%</span>
                </div>
                <div className="text-xs text-muted-foreground mb-1">Your mix: stocks · gold · cash</div>
                <div className="flex h-3 rounded overflow-hidden mb-5">
                  <div style={{ width: `${alloc.stocks}%` }} className="bg-primary" />
                  <div style={{ width: `${alloc.gold}%` }} className="bg-amber-400" />
                  <div style={{ width: `${cashPct}%` }} className="bg-slate-300" />
                </div>
                <Button size="lg" className="w-full sm:w-auto" onClick={() => setGame(playYear(game, alloc))}>
                  {game.years.length === GAME_YEARS - 1 ? 'Play the final year →' : `Play year ${yearNo} →`}
                </Button>
              </div>
            )}

            {done && <Results game={game} copied={copied} setCopied={setCopied} />}
          </div>
        )}

        <Separator className="my-10" />
        <p className="text-xs text-muted-foreground max-w-3xl">
          <strong>About the data:</strong> {MARKET_DATA_SOURCE} Cash earns 0% here, like money kept in a wallet.
          Past performance does not predict future results. This is an educational game, not financial advice.
        </p>
      </div>
    </MainLayout>
  );
};

// ---------- pieces ----------
const AllocRow = ({ label, hint, value, onChange, max }: {
  label: string; hint: string; value: number; onChange: (v: number) => void; max: number;
}) => (
  <div className="py-3 border-b">
    <div className="flex justify-between items-center text-sm mb-3">
      <div><span className="font-medium">{label}</span> <span className="text-muted-foreground">· {hint}</span></div>
      <span className="font-bold tabular-nums w-12 text-right">{value}%</span>
    </div>
    <Slider value={[value]} min={0} max={100} step={5}
      onValueChange={([v]) => onChange(Math.min(v, max))} aria-label={`${label} percentage`} />
  </div>
);

const Ret = ({ label, v, neutral }: { label: string; v: number; neutral?: boolean }) => (
  <div>
    <div className="text-xs text-muted-foreground">{label}</div>
    <div className={`text-lg font-bold tabular-nums flex items-center gap-1 ${neutral ? '' : v > 0.0005 ? 'text-green-700' : v < -0.0005 ? 'text-red-700' : ''}`}>
      {!neutral && (v > 0.0005 ? <TrendingUp className="h-4 w-4" /> : v < -0.0005 ? <TrendingDown className="h-4 w-4" /> : null)}
      {pct(v)}
    </div>
  </div>
);

const YearRecap = ({ r, n, mystery }: { r: YearResult; n: number; mystery: boolean }) => (
  <div className="bg-secondary rounded-md p-5 mt-4">
    <div className="text-sm font-medium mb-3">
      {mystery ? `Year ${n} is over` : `${r.year} is over`}. Your portfolio: <span className="font-bold">{pct(r.portfolioRet)}</span>
    </div>
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      <Ret label="Stocks" v={r.stocksRet} />
      <Ret label="Gold" v={r.goldRet} />
      <Ret label="Cash" v={0} />
      <Ret label="Prices (inflation)" v={r.inflation} neutral />
    </div>
    {!mystery && marketEvents[r.year] && (
      <p className="text-sm mt-4"><span className="font-medium">In the news:</span> {marketEvents[r.year]}</p>
    )}
    {mystery && (
      <p className="text-sm text-muted-foreground mt-4 flex items-center gap-1">
        <HelpCircle className="h-4 w-4" /> The year stays secret until the end.
      </p>
    )}
  </div>
);

const Setup = ({ monthly, setMonthly, customYear, setCustomYear, onScenario, onMystery, onCustom }: {
  monthly: number; setMonthly: (n: number) => void;
  customYear: number; setCustomYear: (n: number) => void;
  onScenario: (s: Scenario) => void; onMystery: () => void; onCustom: () => void;
}) => (
  <div>
    <h2 className="text-xl font-bold mb-4 pb-2 border-b">1. Pick your decade</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <button onClick={onMystery}
        className="text-left border-2 border-primary rounded-md p-5 hover:bg-secondary transition-colors">
        <div className="flex items-center gap-2 text-sm font-medium"><Shuffle className="h-4 w-4" /> Hardest mode</div>
        <div className="text-lg font-bold mt-1">Mystery Decade</div>
        <p className="text-sm text-muted-foreground mt-1">A random decade since 1975. No dates, no headlines. Just you and the numbers.</p>
      </button>
      {SCENARIOS.map(s => (
        <button key={s.id} onClick={() => onScenario(s)}
          className="text-left border rounded-md p-5 hover:bg-secondary transition-colors">
          <div className="text-sm font-medium text-muted-foreground">{s.start}–{s.start + GAME_YEARS}</div>
          <div className="text-lg font-bold mt-1">{s.title}</div>
          <p className="text-sm text-muted-foreground mt-1">{s.blurb}</p>
        </button>
      ))}
    </div>
    <div className="flex flex-wrap items-center gap-3 mt-4 text-sm">
      <span>Or start in any year:</span>
      <select value={customYear} onChange={e => setCustomYear(Number(e.target.value))}
        className="border rounded-md h-9 px-2 bg-background" aria-label="Start year">
        {Array.from({ length: LAST_START - FIRST_YEAR + 1 }, (_, i) => FIRST_YEAR + i).map(y =>
          <option key={y} value={y}>{y}</option>)}
      </select>
      <Button variant="outline" size="sm" onClick={onCustom}>Start {customYear}</Button>
    </div>

    <h2 className="text-xl font-bold mt-10 mb-4 pb-2 border-b">2. Add money every month? <span className="text-muted-foreground font-normal text-base">(optional, pick before you start)</span></h2>
    <div className="flex flex-wrap gap-2">
      {[0, 100, 250, 500].map(m => (
        <Button key={m} variant={monthly === m ? 'default' : 'outline'} onClick={() => setMonthly(m)}>
          {m === 0 ? 'No, just the $10,000' : `+$${m} a month`}
        </Button>
      ))}
    </div>
    <p className="text-sm text-muted-foreground mt-3">
      Adding a fixed amount every month is called <Link className="underline" to="/article/dollar-cost-averaging-investing-without-trying-to-time-the-market">dollar-cost averaging</Link>.
    </p>
  </div>
);

const Results = ({ game, copied, setCopied }: { game: Game; copied: boolean; setCopied: (b: boolean) => void }) => {
  const end = game.start + GAME_YEARS;
  const cpi0 = marketHistory[monthIndex.get(`${game.start}-01`)!][3];
  const cpi1 = marketHistory[monthIndex.get(`${end}-01`)!][3];
  const real = game.value * cpi0 / cpi1;
  const gain = game.value - game.contributed;
  const beatSp = game.value >= game.sp;

  const insights = useMemo(() => {
    const out: { text: string; link?: [string, string] }[] = [];
    const ys = game.years;
    // panic selling: cut stocks hard right after a bad stock year, then stocks rose
    for (let i = 1; i < ys.length; i++) {
      if (ys[i - 1].stocksRet < -0.1 && ys[i].alloc.stocks <= ys[i - 1].alloc.stocks - 30 && ys[i].stocksRet > 0.05) {
        out.push({
          text: `After stocks fell ${pct(ys[i - 1].stocksRet, 0)} in ${game.mystery ? `year ${i}` : ys[i - 1].year}, you cut back on stocks just before they bounced back ${pct(ys[i].stocksRet, 0)}. Selling after a crash is one of the most common and costly investing mistakes.`,
          link: ['Bull markets vs. bear markets', 'bull-markets-vs-bear-markets-what-the-terms-really-mean'],
        });
        break;
      }
    }
    if (beatSp) out.push({ text: `You beat the "just buy the S&P 500 and never touch it" strategy, which ended at ${usd(game.sp)}. Over ten-year periods, most professionally managed stock funds don't.`, link: ['Index funds explained', 'index-funds-explained-why-many-investors-buy-the-whole-market'] });
    else out.push({ text: `Simply putting everything in the S&P 500 and never touching it would have ended at ${usd(game.sp)}, which is ${usd(game.sp - game.value)} more than you. Doing less is often the hardest strategy to beat.`, link: ['Index funds explained', 'index-funds-explained-why-many-investors-buy-the-whole-market'] });
    const cashReal = game.cash * cpi0 / cpi1;
    out.push({ text: `Prices rose ${Math.round((cpi1 / cpi0 - 1) * 100)}% over these ten years. Money kept in cash ended at ${usd(game.cash)}, but that only buys what ${usd(cashReal)} bought at the start.`, link: ['What inflation really means', 'what-inflation-and-deflation-really-mean-for-your-money-and-the-economy'] });
    const worst = [...ys].sort((a, b) => a.portfolioRet - b.portfolioRet)[0];
    if (worst.portfolioRet < -0.15) out.push({ text: `Your worst year was ${pct(worst.portfolioRet, 0)}. Could you have stayed calm through that with real money? That's your risk tolerance.`, link: ['Understanding risk tolerance', 'understanding-risk-tolerance-what-kind-of-investor-are-you'] });
    const usedGold = ys.some(y => y.alloc.gold > 0);
    if (usedGold) out.push({ text: 'You spread money between stocks and gold. They often move differently, which can soften the bad years.', link: ['Diversification', 'diversification-why-you-shouldnt-put-all-your-eggs-in-one-basket'] });
    return out;
  }, [game, beatSp, cpi0, cpi1]);

  const shareText = `I turned ${usd(game.contributed)} into ${usd(game.value)} investing through ${game.start}–${end} in the MoneyMindset Market Time Machine. Can you beat me? moneymindset.live/#/simulator`;

  return (
    <div className="mt-6">
      {game.mystery && (
        <div className="border-2 border-primary rounded-md p-5 mb-6">
          <div className="text-sm font-medium">Mystery revealed</div>
          <div className="text-2xl font-bold">You were investing from {game.start} to {end}</div>
        </div>
      )}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Stat label="Final value" value={usd(game.value)} />
        <Stat label={game.monthly > 0 ? 'Total you put in' : 'You started with'} value={usd(game.contributed)} />
        <Stat label="Gain" value={`${gain >= 0 ? '+' : ''}${usd(gain)}`} />
        <Stat label={`In ${game.start} dollars`} value={usd(real)} />
      </div>

      <h2 className="text-2xl font-bold mb-4">What this teaches</h2>
      <ul className="space-y-4 mb-8">
        {insights.map((it, i) => (
          <li key={i} className="border-l-2 border-primary pl-4">
            <p>{it.text}</p>
            {it.link && <Link to={`/article/${it.link[1]}`} className="text-sm font-medium underline">Read: {it.link[0]} →</Link>}
          </li>
        ))}
      </ul>

      <h2 className="text-2xl font-bold mb-4">Your decade, year by year</h2>
      <div className="overflow-x-auto mb-8">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left text-muted-foreground">
              <th className="py-2 pr-4 font-medium">Year</th>
              <th className="py-2 pr-4 font-medium">Your mix</th>
              <th className="py-2 pr-4 font-medium text-right">Stocks</th>
              <th className="py-2 pr-4 font-medium text-right">Gold</th>
              <th className="py-2 pr-4 font-medium text-right">You</th>
              <th className="py-2 font-medium">What happened</th>
            </tr>
          </thead>
          <tbody>
            {game.years.map(y => (
              <tr key={y.year} className="border-b align-top">
                <td className="py-2 pr-4 font-medium tabular-nums">{y.year}</td>
                <td className="py-2 pr-4 whitespace-nowrap tabular-nums">{y.alloc.stocks}/{y.alloc.gold}/{100 - y.alloc.stocks - y.alloc.gold}</td>
                <td className="py-2 pr-4 text-right tabular-nums">{pct(y.stocksRet)}</td>
                <td className="py-2 pr-4 text-right tabular-nums">{pct(y.goldRet)}</td>
                <td className="py-2 pr-4 text-right tabular-nums font-bold">{pct(y.portfolioRet)}</td>
                <td className="py-2 text-muted-foreground min-w-[220px]">{marketEvents[y.year] ?? ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-xs text-muted-foreground mt-2">Mix = stocks / gold / cash %. Years run January to January.</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button onClick={async () => {
          try { await navigator.clipboard.writeText(shareText); setCopied(true); } catch { /* ignore */ }
        }}>
          {copied ? <Check className="h-4 w-4 mr-2" /> : <Copy className="h-4 w-4 mr-2" />}
          {copied ? 'Copied! Paste it anywhere' : 'Copy my result to share'}
        </Button>
        <Link to="/learn/investing-101"><Button variant="outline">Take the Investing 101 path</Button></Link>
      </div>
    </div>
  );
};

const Stat = ({ label, value }: { label: string; value: string }) => (
  <div className="border rounded-md p-4">
    <div className="text-xs text-muted-foreground">{label}</div>
    <div className="text-2xl font-bold tabular-nums mt-1">{value}</div>
  </div>
);

export default SimulatorPage;
