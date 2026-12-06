import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import { Article, Category, getCategoryLabel } from '@/types/article';
import { articlesAr } from './articles-ar';
import { ui, UiKey } from './ui';
import { pathsAr } from './paths-ar';
import { challengesAr } from './challenges-ar';
import type { LearningPath } from '@/data/learning-paths';
import type { Challenge } from '@/data/challenges';

export type Lang = 'en' | 'ar';

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** UI string in the current language. */
  t: (key: UiKey, vars?: Record<string, string | number>) => string;
  /** Article with Arabic title/excerpt/content swapped in when a translation exists. */
  loc: (a: Article) => Article & { translated: boolean; reviewed: boolean };
  cat: (c: Category) => string;
  /** Locale for dates and numbers (Arabic text, Western digits as used in the UAE). */
  locale: string;
  isTranslated: (slug: string) => boolean;
  /** Learning path text in the current language. */
  pt: (p: LearningPath) => { title: string; tagline: string; description: string; practiceLabel?: string; practiceText?: string };
  /** Daily challenge text in the current language (index into the challenge list). */
  ct: (c: Challenge, index: number) => { title: string; detail: string };
  /** Arrow that points "forward" in the reading direction. */
  fwd: string;
};

const LanguageContext = createContext<Ctx | null>(null);
const KEY = 'mm-lang';

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    try { return window.localStorage.getItem(KEY) === 'ar' ? 'ar' : 'en'; } catch { return 'en'; }
  });

  useEffect(() => {
    const el = document.documentElement;
    el.lang = lang;
    el.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const value = useMemo<Ctx>(() => {
    const dict = ui[lang];
    return {
      lang,
      setLang: (l) => { setLangState(l); try { window.localStorage.setItem(KEY, l); } catch { /* ignore */ } },
      t: (key, vars) => {
        let s = dict[key] ?? ui.en[key] ?? key;
        if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
        return s;
      },
      loc: (a) => {
        const tr = lang === 'ar' ? articlesAr[a.slug] : undefined;
        return tr
          ? { ...a, title: tr.title, excerpt: tr.excerpt, content: tr.content, translated: true, reviewed: tr.reviewed }
          : { ...a, translated: false, reviewed: false };
      },
      cat: (c) => (lang === 'ar' ? ui.ar[`cat.${c}` as UiKey] : getCategoryLabel(c)),
      locale: lang === 'ar' ? 'ar-AE-u-nu-latn' : 'en-US',
      isTranslated: (slug) => !!articlesAr[slug],
      pt: (p) => {
        const a = lang === 'ar' ? pathsAr[p.id] : undefined;
        return a ?? { title: p.title, tagline: p.tagline, description: p.description, practiceLabel: p.practice?.label, practiceText: p.practice?.text };
      },
      ct: (c, i) => (lang === 'ar' && challengesAr[i] ? challengesAr[i] : { title: c.title, detail: c.detail }),
      fwd: lang === 'ar' ? '←' : '→',
    };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLang = () => {
  const c = useContext(LanguageContext);
  if (!c) throw new Error('useLang must be used inside LanguageProvider');
  return c;
};

/** Small toggle for the header. */
export const LanguageToggle = ({ className = '' }: { className?: string }) => {
  const { lang, setLang } = useLang();
  return (
    <button
      onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
      className={`text-sm font-medium border rounded-full px-3 h-8 hover:bg-secondary transition-colors ${className}`}
      aria-label={lang === 'en' ? 'Switch to Arabic' : 'Switch to English'}
      lang={lang === 'en' ? 'ar' : 'en'}
    >
      {lang === 'en' ? 'العربية' : 'English'}
    </button>
  );
};
