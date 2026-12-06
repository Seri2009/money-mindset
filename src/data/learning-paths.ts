// Guided learning paths: existing MoneyMindset articles arranged in a sensible order.
export type LearningPath = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  level: 'Beginner' | 'Intermediate';
  articles: string[]; // article slugs, in order
  practice?: { label: string; to: string; text: string };
};

export const learningPaths: LearningPath[] = [
  {
    id: 'money-basics',
    title: 'Money Basics',
    tagline: 'Everything you need before your first paycheck.',
    description: 'Start here. Learn how bank accounts work, build a budget that actually sticks, and set up the safety net every teen should have.',
    level: 'Beginner',
    articles: [
      'banking-basics-checking-vs-savings-accounts',
      'credit-vs-debit-whats-the-difference',
      'become-a-budgeting-boss-with-this-503020-rule-simply-explained-for-students',
      'needs-vs-wants-a-simple-test-before-every-purchase',
      'building-your-first-emergency-fund-as-a-teen',
      'how-subscriptions-quietly-drain-your-budget',
      'your-first-paycheck-understanding-gross-vs-net-pay',
    ],
    practice: { label: 'Daily Money Challenge', to: '/challenge', text: 'Put it into practice with one small money habit a day.' },
  },
  {
    id: 'investing-101',
    title: 'Investing 101',
    tagline: 'From "what is a stock?" to your first investing plan.',
    description: 'Understand how the stock market works, why time is your biggest advantage, and the simple strategies most long-term investors rely on.',
    level: 'Beginner',
    articles: [
      'what-is-the-stock-market-really',
      'stocks-vs-bonds-whats-the-difference',
      'how-compound-interest-turns-small-savings-into-big-results',
      'the-rule-of-72-quick-math-for-doubling-your-money',
      'diversification-why-you-shouldnt-put-all-your-eggs-in-one-basket',
      'index-funds-explained-why-many-investors-buy-the-whole-market',
      'dollar-cost-averaging-investing-without-trying-to-time-the-market',
      'understanding-risk-tolerance-what-kind-of-investor-are-you',
    ],
    practice: { label: 'Market Time Machine', to: '/simulator', text: 'Test what you learned on ten years of real market history.' },
  },
  {
    id: 'smart-spender',
    title: 'Smart Spender',
    tagline: 'Protect your money from traps, tricks, and scams.',
    description: 'Learn why we buy things we don\'t need, what "pay later" really costs, how credit scores work, and how to spot scams aimed at teens.',
    level: 'Beginner',
    articles: [
      'the-psychology-of-spending-why-we-buy-what-we-dont-need',
      'the-real-cost-of-buy-now-pay-later',
      'what-is-a-credit-score-and-how-is-it-calculated',
      'online-scams-that-target-teens-and-how-to-spot-them',
      'how-to-save-for-a-big-purchase-without-going-into-debt',
      'money-mistakes-to-avoid-in-your-first-year-of-university',
    ],
  },
  {
    id: 'young-entrepreneur',
    title: 'Young Entrepreneur',
    tagline: 'Turn an idea into a real side business.',
    description: 'Go from side-hustle idea to business plan: pricing, profit, cash flow, branding, marketing, and how startups raise money.',
    level: 'Intermediate',
    articles: [
      'what-every-teen-should-know-before-starting-a-side-hustle',
      'the-five-parts-of-a-business-plan-that-matter-most',
      'understanding-profit-vs-revenue',
      'pricing-strategies-how-businesses-decide-what-to-charge',
      'cash-flow-why-profitable-businesses-can-still-fail',
      'the-power-of-branding-why-it-matters-for-your-business',
      'marketing-on-a-budget-lessons-for-student-entrepreneurs',
      'how-startups-raise-money-bootstrapping-angels-and-venture-capital',
    ],
  },
  {
    id: 'how-the-economy-works',
    title: 'How the Economy Works',
    tagline: 'Finally understand the financial news.',
    description: 'GDP, inflation, interest rates, recessions, and market cycles, explained step by step, ending with the 2008 crisis and how currencies work.',
    level: 'Intermediate',
    articles: [
      'what-is-gdp-and-what-does-it-leave-out',
      'what-inflation-and-deflation-really-mean-for-your-money-and-the-economy',
      'interest-rates-101-how-central-bank-decisions-reach-your-wallet',
      'what-is-a-recession-and-how-do-economists-spot-one',
      'bull-markets-vs-bear-markets-what-the-terms-really-mean',
      'the-2008-financial-crisis-what-happened-and-why',
      'how-exchange-rates-work-and-why-they-matter-when-you-travel',
      'why-the-uae-pegs-the-dirham-to-the-us-dollar',
    ],
    practice: { label: 'Market Time Machine', to: '/simulator', text: 'Live through the 2008 crisis yourself in the simulator.' },
  },
  {
    id: 'future-finance-pro',
    title: 'Future Finance Pro',
    tagline: 'Plan your path into a finance or business career.',
    description: 'Choose the right major, explore careers beyond investment banking, build the skills employers want, and stand out in applications.',
    level: 'Intermediate',
    articles: [
      'economics-vs-finance-vs-business-choosing-the-right-major',
      'careers-in-finance-that-arent-investment-banking',
      'what-does-an-investment-banker-actually-do',
      'why-excel-is-a-superpower-for-future-finance-students',
      'investment-clubs-and-stock-pitch-competitions-for-high-schoolers',
      'how-to-land-a-finance-internship-in-high-school',
      'how-to-make-the-most-of-a-business-summer-program',
      'writing-a-strong-supplemental-essay-for-a-business-program',
    ],
  },
];

export const getPath = (id: string) => learningPaths.find(p => p.id === id);
export const pathsForArticle = (slug: string) => learningPaths.filter(p => p.articles.includes(slug));
