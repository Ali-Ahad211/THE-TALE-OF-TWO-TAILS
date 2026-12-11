import React from 'react';
import { Printer, FileText, Sparkles, Sun, Moon } from 'lucide-react';

interface TopBarProps {
  currentTab: 'compendium' | 'compare' | 'audit';
  setCurrentTab: (tab: 'compendium' | 'compare' | 'audit') => void;
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
  onPrint: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentTab,
  setCurrentTab,
  isDark,
  setIsDark,
  onPrint,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-stone-50/95 dark:bg-stone-900/95 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 transition-colors no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark (Single text element) */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded-lg bg-stone-900 dark:bg-stone-100 text-stone-100 dark:text-stone-900 flex items-center justify-center font-editorial-serif font-bold text-lg shadow-sm">
            Ψ
          </div>
          <div className="flex flex-col">
            <span className="font-editorial-serif text-lg font-bold tracking-tight text-stone-900 dark:text-stone-100 whitespace-nowrap">
              Academic Stress Compendium
            </span>
            <span className="text-[10px] uppercase tracking-wider text-stone-500 font-editorial-sans hidden sm:inline">
              Peer-Reviewed Literature Synthesis
            </span>
          </div>
        </div>

        {/* Zone 2: Navigation Links / View Switcher */}
        <nav className="flex items-center gap-1 sm:gap-2 text-sm font-medium">
          <button
            onClick={() => setCurrentTab('compendium')}
            className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all whitespace-nowrap flex items-center gap-1.5 ${
              currentTab === 'compendium'
                ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 shadow-sm'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200 hover:bg-stone-200/50 dark:hover:bg-stone-800/50'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Full Compendium</span>
          </button>

          <button
            onClick={() => setCurrentTab('compare')}
            className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all whitespace-nowrap flex items-center gap-1.5 ${
              currentTab === 'compare'
                ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 shadow-sm'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200 hover:bg-stone-200/50 dark:hover:bg-stone-800/50'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Comparative Matrix</span>
          </button>

          <button
            onClick={() => setCurrentTab('audit')}
            className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all whitespace-nowrap hidden md:flex items-center gap-1.5 ${
              currentTab === 'audit'
                ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 shadow-sm'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200 hover:bg-stone-200/50 dark:hover:bg-stone-800/50'
            }`}
          >
            <span>Verbatim Text Audit</span>
          </button>
        </nav>

        {/* Zone 3: Primary Action & Theme Toggle */}
        <div className="flex items-center gap-2.5 shrink-0 interactive-tools">
          <button
            onClick={() => setIsDark(!isDark)}
            aria-label="Toggle theme"
            className="p-2 rounded-lg text-stone-600 dark:text-stone-400 hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={onPrint}
            className="px-3.5 py-1.5 text-xs sm:text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg shadow-sm transition-colors flex items-center gap-2 whitespace-nowrap"
            title="Export / Print this document as an official PDF"
          >
            <Printer className="w-4 h-4" />
            <span className="hidden sm:inline">Print / Save as PDF</span>
            <span className="sm:hidden">Print</span>
          </button>
        </div>
      </div>
    </header>
  );
};
