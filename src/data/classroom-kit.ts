// Classroom Kit: a free, printable lesson plan + worksheet for each Learning Path.
// Every worksheet question is answerable from the articles in that path.
// Arabic text lives in src/i18n/classroom-ar.ts with the same shape.

export type KitLesson = {
  grades: string;
  minutes: number;
  bigQuestion: string;
  objectives: string[];
  vocab: { term: string; def: string }[];
  flow: { minutes: number; title: string; text: string }[];
  discussion: string[];
  activity: { title: string; intro: string; steps: string[] };
  worksheet: { q: string; lines: number; answer: string }[];
  exitTicket: string[];
  extension: string;
};

export const classroomKit: Record<string, KitLesson> = {
  'money-basics': {
    grades: 'Grades 7–10 (ages 12–16)',
    minutes: 50,
    bigQuestion: 'How can a teenager organise their money so it covers what they need, what they want, and what they might need later?',
    objectives: [
      'Explain the difference between a checking (current) account and a savings account, and between a debit card and a credit card.',
      'Split a monthly income using the 50/30/20 rule.',
      'Use a short test to decide whether a purchase is a need or a want.',
      'Calculate net pay from gross pay and deductions, and the yearly cost of monthly subscriptions.',
    ],
    vocab: [
      { term: 'Checking (current) account', def: 'A bank account for everyday spending, usually with a debit card and little or no interest.' },
      { term: 'Savings account', def: 'A bank account for money you are not spending yet. It pays interest.' },
      { term: 'Debit card', def: 'A card that spends money already in your bank account.' },
      { term: 'Credit card', def: 'A card that lets you borrow up to a limit. Unpaid balances are charged interest.' },
      { term: '50/30/20 rule', def: 'A budget that puts 50% of after-tax income toward needs, 30% toward wants and 20% toward savings or debt repayment.' },
      { term: 'Emergency fund', def: 'Money set aside only for unexpected, necessary costs.' },
      { term: 'Gross pay / net pay', def: 'Gross pay is what you earn before deductions; net pay is what you take home after them.' },
    ],
    flow: [
      { minutes: 5, title: 'Warm-up', text: 'Ask: "If someone gave you 500 dirhams today, what would you do with it?" Collect answers on the board and sort them into three unlabelled columns (needs, wants, saving). Reveal the column names at the end.' },
      { minutes: 10, title: 'Mini-lesson', text: 'Use the vocabulary list to explain bank accounts, debit vs credit, and the 50/30/20 rule. Work through the article example: AED 3,000 → 1,500 needs, 900 wants, 600 savings.' },
      { minutes: 20, title: 'Activity: Build a Month', text: 'Students complete the budgeting activity below in pairs.' },
      { minutes: 10, title: 'Worksheet', text: 'Students start the worksheet individually; finish for homework if needed.' },
      { minutes: 5, title: 'Exit ticket', text: 'Students answer the exit-ticket questions on a slip of paper.' },
    ],
    discussion: [
      'Why might someone keep money in two different accounts instead of one?',
      'Is a phone a need or a want? Does your answer change for the newest model?',
      'The 50/30/20 rule says 30% for wants. Is that too much, too little, or about right for a teenager? Why?',
      'Why should you build your budget around net pay rather than gross pay?',
    ],
    activity: {
      title: 'Build a Month',
      intro: 'Each pair is a student who takes home AED 2,000 a month from allowance and a part-time job.',
      steps: [
        'Use the 50/30/20 rule to find the target amount for needs, wants and savings.',
        'List at least four realistic expenses in each of the needs and wants columns and give each a price.',
        'Adjust until the totals match the targets (or explain why your budget breaks the rule).',
        'Surprise card: your phone screen cracks and the repair costs AED 350. Decide where that money comes from and what you would change next month.',
        'Share one decision with another pair and explain your reasoning.',
      ],
    },
    worksheet: [
      { q: 'Give two features of a checking (current) account and two features of a savings account.', lines: 3, answer: 'Checking: built for everyday spending and frequent transactions; usually comes with a debit card; pays little or no interest. Savings: pays interest; fewer transactions or withdrawal limits; meant for goals and emergencies.' },
      { q: 'Which card lets you spend money you do not currently have? What happens if you do not pay the full bill each month?', lines: 2, answer: 'A credit card. If you do not pay the balance in full, you are charged interest and can end up in debt.' },
      { q: 'Maya takes home AED 2,400 a month. Use the 50/30/20 rule to find how much goes to needs, wants and savings. Show your working.', lines: 3, answer: 'Needs: 2,400 × 0.50 = AED 1,200. Wants: 2,400 × 0.30 = AED 720. Savings: 2,400 × 0.20 = AED 480. Check: 1,200 + 720 + 480 = 2,400.' },
      { q: 'Label each item N (need) or W (want): (a) bus pass to school, (b) concert ticket, (c) new sneakers when your current pair still fits, (d) calculator required for maths class, (e) a third streaming service.', lines: 2, answer: '(a) N, (b) W, (c) W, (d) N, (e) W.' },
      { q: 'Headphones cost AED 450 and you earn AED 30 an hour. How many hours of work do they cost?', lines: 2, answer: '450 ÷ 30 = 15 hours of work.' },
      { q: 'You pay for music streaming ($11/month), video streaming ($15/month) and a gaming subscription ($10/month). What is the total per month and per year? How much would you save in a year by cancelling the gaming subscription?', lines: 3, answer: 'Per month: 11 + 15 + 10 = $36. Per year: 36 × 12 = $432. Cancelling gaming saves 10 × 12 = $120 a year.' },
      { q: 'Omar works 12 hours at $15 an hour. $27 is deducted. Find his gross pay, net pay, and the percentage of gross pay that went to deductions.', lines: 3, answer: 'Gross pay: 12 × 15 = $180. Net pay: 180 − 27 = $153. Deductions: 27 ÷ 180 = 0.15 = 15%.' },
      { q: 'Use the two questions "Did I see this coming?" and "Do I truly need it now?" to decide whether each is a fair use of an emergency fund: (a) a limited-edition hoodie drop, (b) your laptop charger breaks the week before exams.', lines: 3, answer: '(a) Not an emergency: it is not necessary. (b) Fair use: it was unexpected and you need it now.' },
    ],
    exitTicket: [
      'One thing a savings account does that a checking account usually does not.',
      'Your own example of a purchase that is part need and part want.',
    ],
    extension: 'Ask students to track every purchase for one week, sort it into needs, wants and savings, and compare the percentages with 50/30/20.',
  },

  'investing-101': {
    grades: 'Grades 9–12 (ages 14–18)',
    minutes: 50,
    bigQuestion: 'Why does starting to invest early matter so much, and how do investors manage risk?',
    objectives: [
      'Describe what a stock and a bond are and how investors earn money from each.',
      'Compare simple and compound interest and use the Rule of 72.',
      'Explain diversification, index funds and dollar-cost averaging.',
      'Identify the two parts of risk tolerance and why time horizon matters.',
    ],
    vocab: [
      { term: 'Stock (share)', def: 'A small piece of ownership in a company.' },
      { term: 'Bond', def: 'A loan to a company or government that pays interest and returns the face value at the end.' },
      { term: 'Capital gain', def: 'The profit from selling an investment for more than you paid.' },
      { term: 'Compound interest', def: 'Interest earned on both the original amount and the interest already added.' },
      { term: 'Rule of 72', def: 'A shortcut: years to double ≈ 72 ÷ annual rate (as a whole number).' },
      { term: 'Diversification', def: 'Spreading money across many investments so one bad result has a smaller effect.' },
      { term: 'Index fund', def: 'A fund that buys all (or a sample) of the companies in an index, such as the S&P 500.' },
      { term: 'Dollar-cost averaging', def: 'Investing a fixed amount at regular intervals regardless of price.' },
    ],
    flow: [
      { minutes: 5, title: 'Warm-up', text: 'Ask: "Would you rather have $1,000 today or a penny that doubles every day for 30 days?" Let students guess, then reveal: 1 cent × 2²⁹ ≈ $5.4 million on day 30. Link to compounding.' },
      { minutes: 12, title: 'Mini-lesson', text: 'Stocks vs bonds, then simple vs compound interest using the article example ($1,000 at 5%: $1,500 simple vs about $1,628.89 compound after 10 years). Introduce the Rule of 72.' },
      { minutes: 18, title: 'Activity: The Monthly Investor', text: 'Pairs complete the dollar-cost averaging simulation below.' },
      { minutes: 10, title: 'Worksheet', text: 'Students work on the worksheet; calculators allowed.' },
      { minutes: 5, title: 'Exit ticket', text: 'Students answer the exit-ticket questions.' },
    ],
    discussion: [
      'Person A invests $1,000 at 16 and Person B at 36. Why does A end up with almost four times as much at 60?',
      'If someone promises your money will double in one year, what return is that? What does the Rule of 72 suggest about the promise?',
      'Why might most actively managed funds fail to beat their index over long periods?',
      'Two people buy the same index fund. One panics and sells after a 20% drop. Which part of risk tolerance does that show?',
    ],
    activity: {
      title: 'The Monthly Investor',
      intro: 'Each pair invests $50 on the first day of every month for six months. The teacher reads out (or writes) one fund price per month: $10, $8, $5, $10, $12.50, $10.',
      steps: [
        'Each month, record the price and how many shares $50 buys (50 ÷ price).',
        'After six months, add up the total invested and total shares.',
        'Calculate your average cost per share (total invested ÷ total shares).',
        'Calculate the average of the six prices and compare it with your average cost.',
        'Find what your shares are worth at the final price of $10 and discuss why.',
      ],
    },
    worksheet: [
      { q: 'You buy 10 shares at $40 and later sell them at $58. What is your capital gain per share and in total?', lines: 2, answer: 'Per share: 58 − 40 = $18. Total: 18 × 10 = $180.' },
      { q: 'A 6-year bond has a face value of $1,000 and pays 5% interest a year. How much interest do you receive each year and in total? What do you get back at the end (if the issuer does not default)?', lines: 3, answer: 'Each year: 1,000 × 0.05 = $50. Total: 50 × 6 = $300. At the end you also get the $1,000 face value back.' },
      { q: 'You invest $2,000 for 3 years at 6%. Find the final amount with simple interest and with compound interest (compounded yearly).', lines: 4, answer: 'Simple: 2,000 + (2,000 × 0.06 × 3) = 2,000 + 360 = $2,360. Compound: 2,000 × 1.06³ = 2,000 × 1.191016 ≈ $2,382.03. Compounding earns about $22.03 more.' },
      { q: 'Use the Rule of 72: (a) How long does it take to double money at 9% a year? (b) What yearly return would double money in 4 years?', lines: 2, answer: '(a) 72 ÷ 9 = about 8 years. (b) 72 ÷ 4 = about 18% a year.' },
      { q: 'If inflation averages 3% a year, roughly how long until prices double? What does that mean for cash kept under a mattress?', lines: 2, answer: '72 ÷ 3 = about 24 years. Cash would buy roughly half as much after 24 years.' },
      { q: 'Explain in your own words why an S&P 500 index fund is diversified.', lines: 2, answer: 'It holds a small piece of about 500 large U.S. companies, so one company doing badly has only a small effect on the whole investment.' },
      { q: 'A company goes bankrupt. Who is paid back first, its bondholders or its stockholders?', lines: 1, answer: 'Bondholders. Stockholders are last in line.' },
      { q: 'Name the two parts of risk tolerance. Who has a greater ability to take risk: a 16-year-old investing for 40 years, or someone who needs the money next year? Why?', lines: 3, answer: 'Willingness (how you feel about losses) and ability (time horizon, income, emergency savings, goals). The 16-year-old has a greater ability because there is much more time to recover from downturns.' },
    ],
    exitTicket: [
      'One reason investors use both stocks and bonds.',
      'One limitation of dollar-cost averaging.',
    ],
    extension: 'Students use the Market Time Machine on the MoneyMindset site and write a paragraph comparing their simulated result with what dollar-cost averaging would have done.',
  },

  'smart-spender': {
    grades: 'Grades 8–12 (ages 13–18)',
    minutes: 50,
    bigQuestion: 'Who is trying to get our money, and how can we protect it?',
    objectives: [
      'Describe how marketing and emotions influence spending.',
      'Explain how buy now, pay later (BNPL) works and its hidden costs.',
      'Calculate credit utilization and name the factors behind a credit score.',
      'Recognise common scams aimed at teens and know what to do if targeted.',
    ],
    vocab: [
      { term: 'Impulse purchase', def: 'Buying something on the spot without planning to.' },
      { term: 'Buy now, pay later (BNPL)', def: 'Splitting a purchase into instalments, often four, paid over weeks or months.' },
      { term: 'Credit score', def: 'A number lenders use to judge how likely you are to repay. FICO scores range from 300 to 850; UAE AECB scores range from 300 to 900.' },
      { term: 'Credit utilization', def: 'How much of your available credit you are using: balance ÷ limit.' },
      { term: 'Phishing', def: 'Fake messages that try to trick you into giving passwords, codes or payment details.' },
      { term: 'Money mule', def: 'Someone who lets criminals move money through their bank account, which can be illegal.' },
    ],
    flow: [
      { minutes: 5, title: 'Warm-up', text: 'Show three real-looking ads or shop banners (teacher-chosen). Students spot every phrase designed to create urgency.' },
      { minutes: 10, title: 'Mini-lesson', text: 'Why we buy (emotions, marketing, social media), then BNPL and credit scores using the article numbers.' },
      { minutes: 20, title: 'Activity: Scam or Legit?', text: 'Groups sort message cards as described below.' },
      { minutes: 10, title: 'Worksheet', text: 'Students work on the worksheet.' },
      { minutes: 5, title: 'Exit ticket', text: 'Students answer the exit-ticket questions.' },
    ],
    discussion: [
      'Why does paying 100 dirhams four times feel easier than paying 400 once?',
      'Where have you seen "only 3 left!" or "limited time" messages this week?',
      'Why is payment history the biggest part of a FICO score?',
      'Why do scammers try to create urgency?',
    ],
    activity: {
      title: 'Scam or Legit?',
      intro: 'The teacher prepares eight short message cards (texts, DMs, emails, ads). About half are scams based on the seven types in the article: fake store, get-rich-quick, gaming, fake job, phishing, money mule and impersonation.',
      steps: [
        'In groups of three, sort each card into "Scam" or "Probably legit".',
        'For each scam, write the warning signs you spotted.',
        'For one scam card, write the exact steps you would take if you had already replied.',
        'Groups compare answers; the teacher reveals which cards were scams.',
      ],
    },
    worksheet: [
      { q: 'A jacket costs AED 600 and is split into 4 equal BNPL payments. How much is each payment, and how much do you still owe after paying the first one?', lines: 2, answer: 'Each payment: 600 ÷ 4 = AED 150. Still owed after the first: 600 − 150 = AED 450.' },
      { q: 'You have three BNPL plans due on the same day: AED 80, AED 110 and AED 60. How much is due on that day on top of your normal expenses?', lines: 1, answer: '80 + 110 + 60 = AED 250.' },
      { q: 'Your credit card limit is $2,000 and your balance is $700. What is your credit utilization? What is the smallest amount you must pay off to bring it to 30% or less?', lines: 3, answer: 'Utilization: 700 ÷ 2,000 = 0.35 = 35%. 30% of 2,000 = $600, so you must pay off at least 700 − 600 = $100.' },
      { q: 'Which FICO factor carries the most weight, and what percentage is it? Which factor is second?', lines: 2, answer: 'Payment history, 35%. Second: amounts owed (credit utilization), 30%.' },
      { q: 'A text says: "Your bank account will be closed in 24 hours. Verify now: bank-secure-login.co". Give two warning signs and two things you should do.', lines: 3, answer: 'Warning signs: urgent threat, link that does not match the official website, asking you to "verify" details. Do: do not click; contact the bank through its official app or number; tell a parent or trusted adult; report the message.' },
      { q: 'You want a AED 2,400 games console in 8 months. How much must you save each month? About how much is that per week (8 months ≈ 35 weeks)?', lines: 2, answer: 'Per month: 2,400 ÷ 8 = AED 300. Per week: 2,400 ÷ 35 ≈ AED 68.57, so about AED 69.' },
      { q: 'Name two tricks brands use to make us want things.', lines: 2, answer: 'Any two of: scarcity messages ("only 3 left"), limited-time deals, influencers, "everyone is buying this" social pressure.' },
      { q: 'Choose two money mistakes first-year university students make and explain how to avoid each.', lines: 3, answer: 'Any two from the article, e.g. no budget (make one before the semester and track weekly); misusing credit cards (only spend what you can pay in full); buying new textbooks (use the library, used or digital copies).' },
    ],
    exitTicket: [
      'One question to ask yourself before using BNPL.',
      'The first thing to do if you think you have been scammed.',
    ],
    extension: 'Students audit a family\'s (or their own) subscriptions and BNPL plans and present the yearly total.',
  },

  'young-entrepreneur': {
    grades: 'Grades 9–12 (ages 14–18)',
    minutes: 50,
    bigQuestion: 'What does it take to turn an idea into a business that actually makes money?',
    objectives: [
      'Distinguish revenue, expenses and profit, and calculate each.',
      'Apply cost-plus pricing and find a break-even point.',
      'Explain why a profitable business can still run out of cash.',
      'Compare bootstrapping, angel investors and venture capital, including dilution.',
    ],
    vocab: [
      { term: 'Revenue', def: 'All the money a business brings in from sales.' },
      { term: 'Profit', def: 'Revenue minus all expenses.' },
      { term: 'Fixed / variable costs', def: 'Fixed costs stay the same however much you sell; variable costs rise with each sale.' },
      { term: 'Markup', def: 'The percentage added to cost to set a price.' },
      { term: 'Break-even point', def: 'The number of sales needed to cover all costs.' },
      { term: 'Cash flow', def: 'The actual movement of money into and out of a business.' },
      { term: 'Dilution', def: 'When a founder\'s ownership percentage shrinks because new shares are sold to investors.' },
    ],
    flow: [
      { minutes: 5, title: 'Warm-up', text: 'Ask: "A business sold $10,000 of products last month. Is it doing well?" Draw out that we need to know its costs.' },
      { minutes: 10, title: 'Mini-lesson', text: 'Revenue vs profit (the 100 T-shirt example), pricing strategies, and break-even.' },
      { minutes: 20, title: 'Activity: Bake Sale Business Plan', text: 'Groups build a one-page plan as described below.' },
      { minutes: 10, title: 'Worksheet', text: 'Students work on the worksheet.' },
      { minutes: 5, title: 'Exit ticket', text: 'Students answer the exit-ticket questions.' },
    ],
    discussion: [
      'Why is "revenue is the big number, profit is the important one" true?',
      'When would penetration pricing be a good idea? When would it backfire?',
      'Why can fast growth cause cash-flow problems?',
      'Would you rather own 100% of a small company or 40% of a large one? Why?',
    ],
    activity: {
      title: 'Bake Sale Business Plan',
      intro: 'Each group is launching a one-week bake sale at school with a budget of AED 200.',
      steps: [
        'Choose a product and target customer (who will buy it and why).',
        'List startup costs and the cost to make one item.',
        'Choose a pricing strategy from the article and set a price. Justify it.',
        'Calculate the break-even number of sales.',
        'Write a three-sentence marketing plan that costs nothing.',
        'Pitch the plan to the class in 60 seconds.',
      ],
    },
    worksheet: [
      { q: 'You sell 80 cookies at AED 6 each. Ingredients cost AED 150, packaging AED 40 and flyers AED 30. Find revenue, total expenses and profit.', lines: 3, answer: 'Revenue: 80 × 6 = AED 480. Expenses: 150 + 40 + 30 = AED 220. Profit: 480 − 220 = AED 260.' },
      { q: 'A candle costs $5 to make. Using cost-plus pricing with a 60% markup, what price should you charge?', lines: 2, answer: '5 × 1.60 = $8.' },
      { q: 'Your monthly costs are $240 and you make $12 profit per sale. How many sales do you need each month to break even?', lines: 2, answer: '240 ÷ 12 = 20 sales.' },
      { q: 'A school orders 150 T-shirts at $18 each. Materials cost $1,900, paid upfront, and the school will pay in 45 days. Find the profit on the order and explain the cash-flow risk.', lines: 4, answer: 'Revenue: 150 × 18 = $2,700. Profit: 2,700 − 1,900 = $800. Risk: the $1,900 leaves the business now but the $2,700 arrives in 45 days, so the business could run out of cash for rent or new orders in between despite being profitable.' },
      { q: 'Match each to a pricing strategy: (a) a new console launches at a high price, then gets cheaper; (b) a new app starts very cheap to win users; (c) a shirt priced at 9.99; (d) "buy a phone case and screen protector together and save".', lines: 2, answer: '(a) Price skimming, (b) penetration pricing, (c) psychological pricing, (d) bundle pricing.' },
      { q: 'A founder owns 100% of a startup and sells 20% to an angel investor. In the next round, new shares are issued so the new investor owns 20% of the company, and everyone else\'s stake is multiplied by 0.8. What does the founder own after each round?', lines: 3, answer: 'After round 1: 100% − 20% = 80%. After round 2: 80% × 0.8 = 64%.' },
      { q: 'List the five parts of a business plan that matter most.', lines: 2, answer: 'Executive summary; market analysis; product or service description; marketing and sales strategy; financial plan.' },
      { q: 'Give two tips for building a strong brand.', lines: 2, answer: 'Any two of: know your mission; be consistent (same colours, fonts, tone); understand your audience; stay professional; keep improving.' },
    ],
    exitTicket: [
      'The difference between revenue and profit in one sentence.',
      'One way a business can improve its cash flow.',
    ],
    extension: 'Students run the bake sale for real, track every sale and cost, and compare actual profit with their plan.',
  },

  'how-the-economy-works': {
    grades: 'Grades 10–12 (ages 15–18)',
    minutes: 55,
    bigQuestion: 'How do economists measure the health of an economy, and how do those numbers reach our wallets?',
    objectives: [
      'Calculate GDP using C + I + G + (X − M) and explain what GDP leaves out.',
      'Explain why central banks raise or lower interest rates and how that affects households.',
      'Use the two-quarter rule of thumb and the 10% / 20% thresholds for corrections and bear markets.',
      'Convert currencies and explain why the UAE pegs the dirham to the U.S. dollar.',
    ],
    vocab: [
      { term: 'GDP', def: 'The total value of goods and services produced in an economy over a period.' },
      { term: 'Real vs nominal GDP', def: 'Nominal GDP uses current prices; real GDP adjusts for inflation.' },
      { term: 'Inflation / deflation', def: 'A general rise / fall in prices over time.' },
      { term: 'Recession', def: 'A significant decline in economic activity; a common rule of thumb is two consecutive quarters of falling GDP.' },
      { term: 'Correction / bear market', def: 'A fall of 10–20% from a recent high / a fall of 20% or more.' },
      { term: 'Exchange rate', def: 'The price of one currency in terms of another.' },
      { term: 'Currency peg', def: 'A fixed exchange rate, such as AED 3.6725 per U.S. dollar.' },
    ],
    flow: [
      { minutes: 5, title: 'Warm-up', text: 'Read one current economic headline aloud (teacher-chosen). Students list every term they do not fully understand.' },
      { minutes: 15, title: 'Mini-lesson', text: 'GDP formula, inflation and interest rates, recession signals, bull vs bear markets. Return to the warm-up list and check off terms.' },
      { minutes: 20, title: 'Activity: Central Bank Simulation', text: 'Groups act as a central bank as described below.' },
      { minutes: 10, title: 'Worksheet', text: 'Students work on the worksheet.' },
      { minutes: 5, title: 'Exit ticket', text: 'Students answer the exit-ticket questions.' },
    ],
    discussion: [
      'A country\'s GDP rises because a factory cuts down a forest. Is the country better off?',
      'Who gains and who loses when interest rates rise?',
      'Why might the U.S. Federal Reserve\'s decisions affect borrowing costs in the UAE?',
      'What lessons from the 2008 financial crisis still matter today?',
    ],
    activity: {
      title: 'Central Bank Simulation',
      intro: 'Each group is the central bank of an imaginary country with an inflation target of about 2%. The teacher reads out three "economic reports", one at a time.',
      steps: [
        'Report 1: Inflation is 6% and unemployment is low. Decide: raise, hold or lower rates? Write one reason.',
        'Report 2: GDP has fallen for two quarters and unemployment is rising. Decide again.',
        'Report 3: Inflation is 2.1% and growth is steady. Decide again.',
        'For each decision, write one effect on a family with savings and one effect on a family with a loan.',
        'Groups compare decisions. Discuss why real central banks often move in small steps.',
      ],
    },
    worksheet: [
      { q: 'A country has consumption of 500 billion, investment of 150 billion, government spending of 200 billion, exports of 120 billion and imports of 90 billion. Calculate GDP.', lines: 2, answer: '500 + 150 + 200 + (120 − 90) = 500 + 150 + 200 + 30 = 880 billion.' },
      { q: 'Nominal GDP grew 5% this year and inflation was 3%. Roughly how much did real GDP grow? Why do economists prefer real GDP?', lines: 3, answer: 'About 5% − 3% = 2% (more precisely 1.05 ÷ 1.03 − 1 ≈ 1.94%). Real GDP removes the effect of rising prices, so it shows whether the economy actually produced more.' },
      { q: 'Name three things GDP leaves out.', lines: 2, answer: 'Any three of: inequality, unpaid work, the informal economy, environmental costs, well-being and happiness, quality improvements.' },
      { q: 'Inflation is 6% and the central bank targets about 2%. Will it most likely raise or lower interest rates? Give one effect on savers and one on borrowers.', lines: 3, answer: 'Raise. Savers usually earn more interest; borrowers pay more on loans and credit cards, so they borrow and spend less.' },
      { q: 'Quarterly GDP growth: Q1 +0.4%, Q2 −0.2%, Q3 +0.1%, Q4 −0.3%, Q5 −0.5%. Under the two-quarter rule of thumb, when is a recession signalled? Is that rule a perfect definition?', lines: 3, answer: 'After Q5, because Q4 and Q5 are two consecutive quarters of falling GDP (Q2 alone was only one). No: it is only a rule of thumb. In the U.S., economists at the NBER date recessions using many indicators, such as employment, income and spending.' },
      { q: 'An index falls from 5,000 to 4,300. What is the percentage fall, and is it a correction or a bear market? What if it falls to 3,900?', lines: 3, answer: '5,000 − 4,300 = 700; 700 ÷ 5,000 = 14% → correction. 5,000 − 3,900 = 1,100; 1,100 ÷ 5,000 = 22% → bear market.' },
      { q: 'Using an example rate of 1 pound = AED 4.80, how many pounds do you get for AED 3,000? If the pound strengthens to AED 5.00, how many do you get now?', lines: 3, answer: '3,000 ÷ 4.80 = £625. At 5.00: 3,000 ÷ 5.00 = £600. A stronger pound means fewer pounds for the same dirhams. (Rates are examples, not today\'s rates.)' },
      { q: 'At the official peg of AED 3.6725 per dollar, how many dirhams is $250? Give one benefit and one trade-off of the peg.', lines: 3, answer: '250 × 3.6725 = AED 918.13 (918.125 rounded). Benefit: stability for trade and investment (oil is priced in dollars). Trade-off: less control over interest rates; the UAE generally follows the Federal Reserve.' },
    ],
    exitTicket: [
      'One way a central bank decision can reach your wallet.',
      'One reason the 2008 crisis spread around the world.',
    ],
    extension: 'Students follow one economic indicator (inflation, an interest rate or an exchange rate) for a month and present what changed and why.',
  },

  'future-finance-pro': {
    grades: 'Grades 10–12 (ages 15–18)',
    minutes: 50,
    bigQuestion: 'What careers exist in finance and business, and how can a high school student start preparing now?',
    objectives: [
      'Compare economics, finance and business as university majors.',
      'Describe at least four finance careers and what each involves day to day.',
      'Use basic spreadsheet formulas (SUM, AVERAGE, IF) and explain absolute references.',
      'Outline the structure of a stock pitch and a strong supplemental essay.',
    ],
    vocab: [
      { term: 'Asset management', def: 'Managing investments for clients such as pension funds or individuals.' },
      { term: 'Corporate finance', def: 'Managing a company\'s budgets, forecasts, cash and investment decisions.' },
      { term: 'Investment banking', def: 'Advising on mergers and acquisitions and helping companies raise money through stocks and debt.' },
      { term: 'Absolute reference', def: 'A spreadsheet reference like $A$1 that stays fixed when a formula is copied.' },
      { term: 'Investment thesis', def: 'The main reasons you believe a stock is undervalued or overvalued.' },
      { term: 'P/E ratio', def: 'Price per share ÷ earnings per share; a common valuation measure.' },
    ],
    flow: [
      { minutes: 5, title: 'Warm-up', text: 'Students write down every finance job they can name in one minute. Most lists stop at "banker" and "accountant", which sets up the lesson.' },
      { minutes: 10, title: 'Mini-lesson', text: 'The three majors, then a tour of the nine careers in the article and the investment banking career ladder.' },
      { minutes: 20, title: 'Activity: Two-Minute Stock Pitch', text: 'Groups build a mini pitch as described below.' },
      { minutes: 10, title: 'Worksheet', text: 'Students work on the worksheet.' },
      { minutes: 5, title: 'Exit ticket', text: 'Students answer the exit-ticket questions.' },
    ],
    discussion: [
      'Which of the nine careers surprised you most? Which fits your strengths?',
      'Some universities do not offer a business major. How should that affect where you apply?',
      'Why do judges value a pitch that discusses risks?',
      'What makes a "Why this program?" essay specific rather than generic?',
    ],
    activity: {
      title: 'Two-Minute Stock Pitch',
      intro: 'Groups of three choose a well-known public company whose products they use. They need a device with internet access to read the company\'s investor-relations page.',
      steps: [
        'Company overview: what does it do and how does it make money? (one sentence)',
        'Industry: one trend and one competitor.',
        'Investment thesis: two reasons it could be a good or bad investment.',
        'One risk that could prove you wrong.',
        'Recommendation: buy, sell or hold.',
        'Present in two minutes; the class asks one tough question per group.',
      ],
    },
    worksheet: [
      { q: 'Which major focuses on each? (a) why markets and economies behave as they do; (b) how to manage and invest money; (c) how organisations run as a whole.', lines: 2, answer: '(a) Economics, (b) Finance, (c) Business.' },
      { q: 'Name the career: (a) builds budgets and forecasts inside a company; (b) researches companies and builds portfolios for clients; (c) helps organisations prepare for market shocks and downturns; (d) combines technology and finance.', lines: 2, answer: '(a) Corporate finance, (b) Asset management, (c) Risk management, (d) Fintech.' },
      { q: 'Put the investment banking ranks in order from entry level: Vice President, Analyst, Managing Director, Associate, Director.', lines: 1, answer: 'Analyst → Associate → Vice President → Director (or Senior Vice President) → Managing Director.' },
      { q: 'Cells B2 to B5 contain 120, 80, 45 and 55. What do =SUM(B2:B5) and =AVERAGE(B2:B5) return? If B6 contains =SUM(B2:B5), what does =IF(B6>250,"Over budget","On track") return?', lines: 3, answer: 'SUM: 120 + 80 + 45 + 55 = 300. AVERAGE: 300 ÷ 4 = 75. IF: 300 > 250, so "Over budget".' },
      { q: 'What is the difference between A1 and $A$1 when you copy a formula?', lines: 2, answer: 'A1 is relative and shifts when copied; $A$1 is absolute and stays fixed.' },
      { q: 'A company\'s share price is $60 and its earnings per share are $4. What is its P/E ratio?', lines: 1, answer: '60 ÷ 4 = 15.' },
      { q: 'List the six parts of a strong stock pitch. Which one is "the heart of your pitch"?', lines: 2, answer: 'Company overview, industry analysis, investment thesis, valuation, risks, recommendation. The investment thesis is the heart.' },
      { q: 'Rewrite this vague essay sentence to be specific: "I want to study business because I am passionate about it."', lines: 3, answer: 'Answers vary. A strong rewrite names a real experience and a concrete goal, e.g. "Running my school\'s bake sale showed me that pricing decisions change profit, and I want to study how firms make those decisions."' },
    ],
    exitTicket: [
      'One finance career you had not heard of before today.',
      'One skill you could start building this month.',
    ],
    extension: 'Students build a personal budget or portfolio tracker in Excel or Google Sheets using at least SUM, AVERAGE and IF, and an absolute reference.',
  },
};

export const kitPathIds = Object.keys(classroomKit);
