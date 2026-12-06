// Daily Money Challenges: one small, doable action per day, each linked to an article.
export type Challenge = {
  title: string;
  detail: string;
  type: 'Save' | 'Spend smart' | 'Learn' | 'Plan' | 'Earn' | 'Protect';
  article?: string;
  to?: string; // a site page instead of an article
};

export const challenges: Challenge[] = [
  { type: 'Plan', title: 'Track every purchase today', detail: 'Write down everything you spend money on today, even the small stuff. Awareness is step one of every budget.', article: 'become-a-budgeting-boss-with-this-503020-rule-simply-explained-for-students' },
  { type: 'Save', title: 'Skip one takeaway', detail: 'Make or bring your own food or drink once today, and move what you would have spent into savings.', article: 'building-your-first-emergency-fund-as-a-teen' },
  { type: 'Learn', title: 'Calculate the Rule of 72', detail: 'Divide 72 by 8. That\'s roughly how many years money takes to double at 8% a year. Try it with 4% and 12% too.', article: 'the-rule-of-72-quick-math-for-doubling-your-money' },
  { type: 'Spend smart', title: 'Run the needs-vs-wants test', detail: 'Before your next purchase, ask: would my life be noticeably harder without this? Decide honestly.', article: 'needs-vs-wants-a-simple-test-before-every-purchase' },
  { type: 'Protect', title: 'Turn on two-factor login', detail: 'Switch on two-factor authentication for your most important account (email, bank app, or main social account).', article: 'online-scams-that-target-teens-and-how-to-spot-them' },
  { type: 'Plan', title: 'List your subscriptions', detail: 'Write down every subscription you or your family pay for that you use. Add up the yearly cost.', article: 'how-subscriptions-quietly-drain-your-budget' },
  { type: 'Learn', title: 'Look up one company\'s revenue', detail: 'Pick a brand you use every day and find how much revenue it made last year. Then find its profit. Notice the difference?', article: 'understanding-profit-vs-revenue' },
  { type: 'Save', title: 'Start a 24-hour wishlist', detail: 'Anything non-essential you want today goes on a list instead of in your cart. Check it again tomorrow.', article: 'the-psychology-of-spending-why-we-buy-what-we-dont-need' },
  { type: 'Earn', title: 'Write down three skills', detail: 'List three things you\'re good at that someone might pay for. That\'s the start of a side-hustle idea.', article: 'what-every-teen-should-know-before-starting-a-side-hustle' },
  { type: 'Learn', title: 'Check today\'s exchange rate', detail: 'Look up how many dirhams one euro buys today. Then think about what that means for your next trip.', article: 'how-exchange-rates-work-and-why-they-matter-when-you-travel' },
  { type: 'Spend smart', title: 'Compare prices three ways', detail: 'Before buying something today, compare its price in at least three places (online or in store).', article: 'how-to-save-for-a-big-purchase-without-going-into-debt' },
  { type: 'Plan', title: 'Set one savings goal', detail: 'Pick something you want, find its exact price, choose a deadline, and divide to get your weekly savings target.', article: 'how-to-save-for-a-big-purchase-without-going-into-debt' },
  { type: 'Learn', title: 'Find the S&P 500 today', detail: 'Look up where the S&P 500 index closed today and whether it went up or down. Can you guess why?', article: 'what-is-the-stock-market-really' },
  { type: 'Protect', title: 'Spot a scam', detail: 'Find one ad or message today that seems too good to be true. What were the warning signs?', article: 'online-scams-that-target-teens-and-how-to-spot-them' },
  { type: 'Save', title: 'Round up a purchase', detail: 'For one purchase today, round up to the next 10 and put the difference into savings.', article: 'building-your-first-emergency-fund-as-a-teen' },
  { type: 'Learn', title: 'Ask someone about their first job', detail: 'Ask a parent or relative what their first job was and what they did with their first paycheck.', article: 'your-first-paycheck-understanding-gross-vs-net-pay' },
  { type: 'Spend smart', title: 'Have a no-spend day', detail: 'Go the whole day without buying anything that isn\'t essential.', article: 'the-psychology-of-spending-why-we-buy-what-we-dont-need' },
  { type: 'Learn', title: 'Compound one number', detail: 'Work out what 1,000 grows to at 7% a year after 10, 20 and 40 years: 1,000 × 1.07ⁿ.', article: 'how-compound-interest-turns-small-savings-into-big-results' },
  { type: 'Plan', title: 'Try the 50/30/20 split', detail: 'Take your allowance or income and split it: 50% needs, 30% wants, 20% savings. How close are you now?', article: 'become-a-budgeting-boss-with-this-503020-rule-simply-explained-for-students' },
  { type: 'Earn', title: 'Price a service', detail: 'Pick a service you could offer (tutoring, editing, pet sitting) and research what others charge for it.', article: 'pricing-strategies-how-businesses-decide-what-to-charge' },
  { type: 'Learn', title: 'Read one financial headline', detail: 'Read one business news headline today and explain it to someone in one sentence.', article: 'interest-rates-101-how-central-bank-decisions-reach-your-wallet' },
  { type: 'Protect', title: 'Check your passwords', detail: 'Make sure your bank or payment app doesn\'t share a password with any other account.', article: 'online-scams-that-target-teens-and-how-to-spot-them' },
  { type: 'Spend smart', title: 'Find the "pay later" fine print', detail: 'Find a "buy now, pay later" offer and read what happens if you miss a payment.', article: 'the-real-cost-of-buy-now-pay-later' },
  { type: 'Save', title: 'Sell or swap one unused item', detail: 'Find one thing you no longer use and list it for sale or swap it with a friend.', article: 'how-to-save-for-a-big-purchase-without-going-into-debt' },
  { type: 'Learn', title: 'Name three companies in an index fund', detail: 'Look up the biggest holdings of an S&P 500 index fund. Do you use their products?', article: 'index-funds-explained-why-many-investors-buy-the-whole-market' },
  { type: 'Plan', title: 'Price your dream career', detail: 'Look up the typical starting salary for a career you\'re interested in.', article: 'careers-in-finance-that-arent-investment-banking' },
  { type: 'Learn', title: 'Calculate a price change', detail: 'Find something you buy often and compare its price today with a year ago. What\'s the percentage change?', article: 'what-inflation-and-deflation-really-mean-for-your-money-and-the-economy' },
  { type: 'Spend smart', title: 'Count the hours', detail: 'Pick something you want and divide its price by an hourly wage. How many hours of work does it cost?', article: 'your-first-paycheck-understanding-gross-vs-net-pay' },
  { type: 'Earn', title: 'Write a one-sentence business pitch', detail: 'Describe a business idea in one sentence: who it helps, what problem it solves, how it makes money.', article: 'the-five-parts-of-a-business-plan-that-matter-most' },
  { type: 'Learn', title: 'Play one Time Machine year', detail: 'Open the Market Time Machine and invest through at least one year of history.', to: '/simulator' },
  { type: 'Save', title: 'Pack instead of buy', detail: 'Bring snacks or a water bottle from home today instead of buying them.', article: 'building-your-first-emergency-fund-as-a-teen' },
  { type: 'Learn', title: 'Debit or credit?', detail: 'Explain to someone the difference between a debit card and a credit card in under 30 seconds.', article: 'credit-vs-debit-whats-the-difference' },
  { type: 'Plan', title: 'Write your money goal for the year', detail: 'Write one money goal for the next 12 months and put it somewhere you\'ll see it.', article: 'how-to-save-for-a-big-purchase-without-going-into-debt' },
  { type: 'Protect', title: 'Review your privacy settings', detail: 'Check that your main social account doesn\'t publicly show your school, birthday, or phone number.', article: 'online-scams-that-target-teens-and-how-to-spot-them' },
  { type: 'Learn', title: 'Bull or bear?', detail: 'Find out whether the S&P 500 is above or below where it was a year ago.', article: 'bull-markets-vs-bear-markets-what-the-terms-really-mean' },
  { type: 'Spend smart', title: 'Unsubscribe from one shop\'s emails', detail: 'Unsubscribe from one store\'s marketing emails or notifications. Fewer ads, fewer impulse buys.', article: 'the-psychology-of-spending-why-we-buy-what-we-dont-need' },
  { type: 'Earn', title: 'Ask for a chore you can be paid for', detail: 'Offer to do an extra task at home or for a neighbor in exchange for pay.', article: 'what-every-teen-should-know-before-starting-a-side-hustle' },
  { type: 'Learn', title: 'Spot a brand strategy', detail: 'Pick a brand you love. What makes it feel different from cheaper competitors?', article: 'the-power-of-branding-why-it-matters-for-your-business' },
  { type: 'Save', title: 'Move savings first', detail: 'Next time you get money, move your savings share before you spend anything.', article: 'building-your-first-emergency-fund-as-a-teen' },
  { type: 'Learn', title: 'Find a dividend', detail: 'Look up one company that pays a dividend and find its dividend yield.', article: 'dividends-how-companies-share-their-profits' },
  { type: 'Plan', title: 'Check your risk comfort', detail: 'If 1,000 you invested dropped to 700 in a month, would you sell, hold, or buy more? Be honest.', article: 'understanding-risk-tolerance-what-kind-of-investor-are-you' },
  { type: 'Learn', title: 'Explain GDP to a friend', detail: 'Explain in two sentences what GDP measures and one thing it leaves out.', article: 'what-is-gdp-and-what-does-it-leave-out' },
  { type: 'Spend smart', title: 'Wait before you buy', detail: 'If you want something non-essential today, wait 24 hours first. Do you still want it?', article: 'needs-vs-wants-a-simple-test-before-every-purchase' },
  { type: 'Protect', title: 'Never share a code', detail: 'Remind yourself (and a friend): never share a one-time login code with anyone, even "support".', article: 'online-scams-that-target-teens-and-how-to-spot-them' },
  { type: 'Learn', title: 'Look up the UAE dirham peg', detail: 'Check today\'s USD to AED rate. Is it still about 3.67?', article: 'why-the-uae-pegs-the-dirham-to-the-us-dollar' },
  { type: 'Earn', title: 'Practice your Excel', detail: 'Build a tiny spreadsheet of this week\'s spending with a SUM formula.', article: 'why-excel-is-a-superpower-for-future-finance-students' },
  { type: 'Save', title: 'Cancel one thing you don\'t use', detail: 'Cancel (or ask a parent to cancel) one subscription or membership you haven\'t used in a month.', article: 'how-subscriptions-quietly-drain-your-budget' },
  { type: 'Learn', title: 'Find what oil costs today', detail: 'Look up today\'s oil price per barrel. How might it affect prices in the UAE?', article: 'the-economics-of-oil-why-prices-swing-so-much' },
  { type: 'Plan', title: 'Make an emergency list', detail: 'List three unexpected costs that could happen to you this year and what each would cost.', article: 'building-your-first-emergency-fund-as-a-teen' },
  { type: 'Learn', title: 'Read one lesson in a learning path', detail: 'Pick any learning path and read the next lesson.', to: '/learn' },
];

/** Same challenge for everyone on a given local date. */
export const challengeIndexForDate = (key: string) => {
  const [y, m, d] = key.split('-').map(Number);
  const day = Math.floor(Date.UTC(y, m - 1, d) / 86400000);
  return ((day % challenges.length) + challenges.length) % challenges.length;
};
export const challengeForDate = (key: string) => challenges[challengeIndexForDate(key)];
