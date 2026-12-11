import React from 'react';
import { Search, BookOpen, Users, Bookmark, FileSpreadsheet, CheckCircle2 } from 'lucide-react';

interface DocumentHeroProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedArticleId: string | 'all';
  setSelectedArticleId: (id: string | 'all') => void;
  articlesCount: number;
  fontSize: 'sm' | 'base' | 'lg';
  setFontSize: (size: 'sm' | 'base' | 'lg') => void;
}

export const DocumentHero: React.FC<DocumentHeroProps> = ({
  searchQuery,
  setSearchQuery,
  selectedArticleId,
  setSelectedArticleId,
  articlesCount,
  fontSize,
  setFontSize,
}) => {
  return (
    <div className="border-b border-stone-200 dark:border-stone-800 bg-gradient-to-b from-stone-100/60 to-transparent dark:from-stone-900/40 dark:to-transparent pt-8 pb-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Urdu & English Alignment Status Pill / Banner */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/50 text-amber-900 dark:text-amber-200 text-xs sm:text-sm">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="font-semibold text-stone-900 dark:text-stone-100">
              دستاویز فل فارمیٹ اور الائن ہو چکی ہے:
            </span>
            <span className="text-stone-700 dark:text-stone-300">
              تمام اصل متن (Text) بغیر کسی تبدیلی کے 100٪ محفوظ ہے۔ واضح ہیڈنگز، ڈیفینیشنز، ایبسٹریکٹس، مصنفین اور APA 7th حوالہ جات ترتیب دیے گئے ہیں۔
            </span>
          </div>
          <span className="text-[11px] font-mono tracking-tight text-stone-500 dark:text-stone-400 shrink-0">
            APA 7th Edition Standard
          </span>
        </div>

        {/* Editorial Title Block with Curatorial Rigor */}
        <div className="text-center md:text-left mb-6">
          <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-2 font-editorial-sans">
            <span>Executive Academic Compendium</span>
            <span aria-hidden="true">·</span>
            <span>Higher Education Research</span>
            <span aria-hidden="true">·</span>
            <span>Psychological & Empirical Synthesis</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-editorial-serif font-bold text-stone-900 dark:text-stone-100 tracking-tight leading-tight">
            Academic Stress Among University Students:
            <span className="block text-2xl sm:text-3xl lg:text-4xl font-normal text-stone-700 dark:text-stone-300 mt-1">
              Causes, Conceptual Dimensions, and Empirical Consequences
            </span>
          </h1>

          <p className="mt-3 text-sm sm:text-base text-stone-600 dark:text-stone-400 max-w-3xl leading-relaxed">
            A comprehensive, publication-formatted compilation of 4 foundational empirical investigations examining psychological arousal, examination pressure, parental expectations, task overload, and depression across higher education institutions.
          </p>
        </div>

        {/* Quick Analytical Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-y border-stone-200 dark:border-stone-800 my-6">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-stone-200/60 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-stone-500 dark:text-stone-400">Total Studies</div>
              <div className="text-sm font-bold text-stone-900 dark:text-stone-100 font-mono">
                {articlesCount} Peer-Reviewed
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-stone-200/60 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-stone-500 dark:text-stone-400">Investigated Cohorts</div>
              <div className="text-sm font-bold text-stone-900 dark:text-stone-100 font-mono">
                660+ Stratified Sample
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-stone-200/60 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
              <Bookmark className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-stone-500 dark:text-stone-400">Citation Standard</div>
              <div className="text-sm font-bold text-stone-900 dark:text-stone-100 font-mono">
                APA 7th Verified
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-stone-200/60 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
              <FileSpreadsheet className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-stone-500 dark:text-stone-400">Key Focus Areas</div>
              <div className="text-sm font-bold text-stone-900 dark:text-stone-100 font-mono">
                Exams, Family & Depression
              </div>
            </div>
          </div>
        </div>

        {/* Toolbar: Search + Quick Jump + Font Scaler (hidden on print) */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 no-print">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic, author, concept, or DOI..."
              className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm rounded-lg bg-white dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700 text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-400 dark:focus:ring-stone-600 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-stone-600 dark:hover:text-stone-200"
              >
                Clear
              </button>
            )}
          </div>

          {/* Controls: Article Filter & Reading Size */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Quick Article Jump Buttons */}
            <div className="flex items-center gap-1 bg-stone-200/60 dark:bg-stone-800 p-1 rounded-lg text-xs font-medium">
              <button
                onClick={() => setSelectedArticleId('all')}
                className={`px-2.5 py-1 rounded-md transition-all ${
                  selectedArticleId === 'all'
                    ? 'bg-white dark:bg-stone-700 text-stone-900 dark:text-stone-100 shadow-xs font-semibold'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                }`}
              >
                All (4)
              </button>
              {[1, 2, 3, 4].map((num) => (
                <button
                  key={num}
                  onClick={() => setSelectedArticleId(`article-${num}`)}
                  className={`px-2 py-1 rounded-md transition-all font-mono ${
                    selectedArticleId === `article-${num}`
                      ? 'bg-white dark:bg-stone-700 text-stone-900 dark:text-stone-100 shadow-xs font-bold'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                  }`}
                  title={`View Paper 0${num}`}
                >
                  P{num}
                </button>
              ))}
            </div>

            {/* Font Scaler */}
            <div className="flex items-center gap-1 bg-stone-200/60 dark:bg-stone-800 p-1 rounded-lg text-xs font-medium" title="Adjust reading font scale">
              <button
                onClick={() => setFontSize('sm')}
                className={`px-2 py-1 rounded-md transition-all ${
                  fontSize === 'sm'
                    ? 'bg-white dark:bg-stone-700 text-stone-900 dark:text-stone-100 font-bold shadow-xs'
                    : 'text-stone-500 dark:text-stone-400'
                }`}
              >
                A-
              </button>
              <button
                onClick={() => setFontSize('base')}
                className={`px-2 py-1 rounded-md transition-all ${
                  fontSize === 'base'
                    ? 'bg-white dark:bg-stone-700 text-stone-900 dark:text-stone-100 font-bold shadow-xs'
                    : 'text-stone-500 dark:text-stone-400'
                }`}
              >
                A
              </button>
              <button
                onClick={() => setFontSize('lg')}
                className={`px-2 py-1 rounded-md transition-all ${
                  fontSize === 'lg'
                    ? 'bg-white dark:bg-stone-700 text-stone-900 dark:text-stone-100 font-bold shadow-xs'
                    : 'text-stone-500 dark:text-stone-400'
                }`}
              >
                A+
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
