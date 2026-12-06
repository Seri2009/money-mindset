// Arabic translations of MoneyMindset articles, keyed by article slug.
// Set reviewed: true once a native Arabic speaker has checked a translation;
// that removes the "AI-assisted translation" note from the article.
import { moneyBasics1 } from './ar/money-basics-1';
import { moneyBasics2 } from './ar/money-basics-2';
import { investing1 } from './ar/investing-1';
import { investing2 } from './ar/investing-2';
import { seri1 } from './ar/seri-1';
import { seri2 } from './ar/seri-2';
import { seri3 } from './ar/seri-3';
import { seri4 } from './ar/seri-4';
import { seri5 } from './ar/seri-5';
import { seri6 } from './ar/seri-6';
import { seri7 } from './ar/seri-7';
import { seri8 } from './ar/seri-8';
import { seri9 } from './ar/seri-9';
import { old1 } from './ar/old-1';
import { old2 } from './ar/old-2';
import { old3 } from './ar/old-3';
import { old4 } from './ar/old-4';
import { old5 } from './ar/old-5';
import { old6 } from './ar/old-6';
import { old7 } from './ar/old-7';

export type ArTranslation = {
  title: string;
  excerpt: string;
  content: string;
  reviewed: boolean;
};

export const articlesAr: Record<string, ArTranslation> = {
  ...moneyBasics1,
  ...moneyBasics2,
  ...investing1,
  ...investing2,
  ...seri1,
  ...seri2,
  ...seri3,
  ...seri4,
  ...seri5,
  ...seri6,
  ...seri7,
  ...seri8,
  ...seri9,
  ...old1,
  ...old2,
  ...old3,
  ...old4,
  ...old5,
  ...old6,
  ...old7,
};
