import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { getRecentArticles } from '@/data/generated-articles';
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useLang, LanguageToggle } from '@/i18n/LanguageContext';

const Header = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const { t, loc, locale } = useLang();
  const today = new Date();
  const formattedDate = today.toLocaleDateString(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  const articles = getRecentArticles(20);

  const handleSearch = (articleSlug: string) => {
    setSearchOpen(false);
    navigate(`/article/${articleSlug}`);
  };

  // Handle keyboard shortcut for search
  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`print:hidden border-b border-border sticky top-0 bg-background z-50 transition-all duration-300 ${
        scrolled ? 'bg-opacity-90 py-0' : 'bg-opacity-100'
      }`}
    >
      <div className={`relative container mx-auto px-4 flex items-center justify-between ${
        scrolled ? 'h-12' : 'h-16'
      } transition-all duration-300`}>
        <div className="flex items-center">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <span className="sr-only">{t('nav.menu')}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="4" x2="20" y1="12" y2="12" />
                  <line x1="4" x2="20" y1="6" y2="6" />
                  <line x1="4" x2="20" y1="18" y2="18" />
                </svg>
              </Button>
            </SheetTrigger>
            <SheetContent side={document.documentElement.dir === 'rtl' ? 'right' : 'left'} className="w-[300px] sm:w-[400px]">
              <div className="mb-8">
                <h2 className="text-2xl font-bold tracking-tighter">MoneyMindset</h2>
              </div>
              <nav className="flex flex-col gap-4">
                <Link to="/category/personal-finance" className="text-sm font-medium hover:text-primary/80">{t('nav.personal')}</Link>
                <Link to="/category/investing-wealth" className="text-sm font-medium hover:text-primary/80">{t('nav.investing')}</Link>
                <Link to="/category/entrepreneurship-business" className="text-sm font-medium hover:text-primary/80">{t('nav.entrepreneurship')}</Link>
                <Link to="/category/financial-education-career" className="text-sm font-medium hover:text-primary/80">{t('nav.career')}</Link>
                <Link to="/category/financial-concepts-news" className="text-sm font-medium hover:text-primary/80">{t('nav.news')}</Link>
                <Link to="/category/global-economics-trends" className="text-sm font-medium hover:text-primary/80">{t('nav.global')}</Link>
                <div className="border-t pt-4 mt-2 text-xs font-medium text-muted-foreground">{t('nav.tools')}</div>
                <Link to="/learn" className="text-sm font-bold hover:text-primary/80">{t('nav.learningPaths')}</Link>
                <Link to="/simulator" className="text-sm font-bold hover:text-primary/80">{t('nav.marketTimeMachine')}</Link>
                <Link to="/challenge" className="text-sm font-bold hover:text-primary/80">{t('nav.challenge')}</Link>
                <Link to="/teach" className="text-sm font-bold hover:text-primary/80">{t('nav.teach')}</Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
        
        {/* Logo */}
        <Link to="/" className="md:absolute md:left-1/2 md:-translate-x-1/2 flex items-center">
          <h1 className={`font-bold tracking-tighter transition-all duration-300 ${
            scrolled ? 'text-xl' : 'text-2xl'
          }`}>MoneyMindset</h1>
        </Link>
        
        {/* Search button */}
        <div className="flex items-center gap-2">
          <Link to="/teach" className="hidden md:inline text-sm font-medium whitespace-nowrap hover:text-primary/80 me-2">{t('nav.teach')}</Link>
          <LanguageToggle />
          <Button variant="ghost" size="icon" onClick={() => setSearchOpen(true)}>
            <Search className="h-5 w-5" />
            <span className="sr-only">{t('search.label')}</span>
          </Button>
        </div>
      </div>
      
      {/* Date display */}
      <div className={`container mx-auto px-4 py-2 text-sm text-muted-foreground transition-all duration-300 ${
        scrolled ? 'hidden' : 'block'
      }`}>
        {formattedDate}
      </div>
      
      {/* Category navigation - only visible on desktop */}
      <nav className={`hidden md:flex container mx-auto px-4 justify-center transition-all duration-300 ${
        scrolled ? 'py-1' : 'py-2'
      }`}>
        <ul className={`flex flex-wrap justify-center items-center gap-y-2 transition-all duration-300 ${
          scrolled ? 'pb-1' : 'pb-3'
        }`}>
          <li className="px-4"><Link to="/category/personal-finance" className="text-sm font-medium whitespace-nowrap hover:text-primary/80">{t('nav.personal')}</Link></li>
          <li className="px-4"><Link to="/category/investing-wealth" className="text-sm font-medium whitespace-nowrap hover:text-primary/80">{t('nav.investing')}</Link></li>
          <li className="px-4"><Link to="/category/entrepreneurship-business" className="text-sm font-medium whitespace-nowrap hover:text-primary/80">{t('nav.entrepreneurship')}</Link></li>
          <li className="px-4"><Link to="/category/financial-education-career" className="text-sm font-medium whitespace-nowrap hover:text-primary/80">{t('nav.career')}</Link></li>
          <li className="px-4"><Link to="/category/financial-concepts-news" className="text-sm font-medium whitespace-nowrap hover:text-primary/80">{t('nav.news')}</Link></li>
          <li className="px-4"><Link to="/category/global-economics-trends" className="text-sm font-medium whitespace-nowrap hover:text-primary/80">{t('nav.global')}</Link></li>
          <li className="px-2 text-border select-none" aria-hidden="true">|</li>
          <li className="px-4"><Link to="/learn" className="text-sm font-bold whitespace-nowrap hover:text-primary/80">{t('nav.learn')}</Link></li>
          <li className="px-4"><Link to="/simulator" className="text-sm font-bold whitespace-nowrap hover:text-primary/80">{t('nav.timeMachine')}</Link></li>
          <li className="px-4"><Link to="/challenge" className="text-sm font-bold whitespace-nowrap hover:text-primary/80">{t('nav.challenge')}</Link></li>
        </ul>
      </nav>

      {/* Search Dialog */}
      <CommandDialog open={searchOpen} onOpenChange={setSearchOpen}>
        <CommandInput placeholder={t('search.placeholder')} />
        <CommandList>
          <CommandEmpty>{t('search.empty')}</CommandEmpty>
          <CommandGroup heading={t('search.heading')}>
            {articles.map((article) => (
              <CommandItem
                key={article.id}
                onSelect={() => handleSearch(article.slug)}
              >
                {loc(article).title}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </header>
  );
};

export default Header;
