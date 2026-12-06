import React from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '@/i18n/LanguageContext';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { t } = useLang();
  
  return (
    <footer className="print:hidden border-t border-border bg-secondary mt-12 py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">MoneyMindset</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {t('footer.tagline')}
            </p>
          </div>
          
          <div>
            <h4 className="font-medium mb-4">{t('footer.categories')}</h4>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <li><Link to="/category/personal-finance" className="hover:underline">{t('nav.personal')}</Link></li>
              <li><Link to="/category/investing-wealth" className="hover:underline">{t('nav.investing')}</Link></li>
              <li><Link to="/category/entrepreneurship-business" className="hover:underline">{t('nav.entrepreneurship')}</Link></li>
              <li><Link to="/category/financial-education-career" className="hover:underline">{t('nav.career')}</Link></li>
              <li><Link to="/category/financial-concepts-news" className="hover:underline">{t('nav.news')}</Link></li>
              <li><Link to="/category/global-economics-trends" className="hover:underline">{t('nav.global')}</Link></li>
              <li><Link to="/learn" className="hover:underline font-medium">{t('nav.learningPaths')}</Link></li>
              <li><Link to="/simulator" className="hover:underline font-medium">{t('nav.marketTimeMachine')}</Link></li>
              <li><Link to="/challenge" className="hover:underline font-medium">{t('nav.dailyMoneyChallenge')}</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-border grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div className="flex justify-start order-2 md:order-1">
            <p className="text-sm text-muted-foreground">{t('footer.rights', { year: currentYear })}</p>
          </div>
          <div className="flex justify-center order-1 md:order-2">
            <p className="text-sm text-muted-foreground">{t('footer.credits')}</p>
          </div>
          <div className="flex justify-end order-3">
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <span className="sr-only">Twitter</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <span className="sr-only">LinkedIn</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <span className="sr-only">Facebook</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;