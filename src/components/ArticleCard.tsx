import React, { useState } from 'react';
import { AcademicArticle } from '../data/academicArticles';
import {
  ExternalLink,
  Copy,
  Check,
  BookOpen,
  Users,
  Quote,
  Activity,
  AlertTriangle,
  Lightbulb,
  FileCheck
} from 'lucide-react';

interface ArticleCardProps {
  article: AcademicArticle;
  fontSize: 'sm' | 'base' | 'lg';
  isLast: boolean;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({
  article,
  fontSize,
  isLast,
}) => {
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => {
      setCopiedType(null);
    }, 2000);
  };

  const getFontSizeClass = () => {
    switch (fontSize) {
      case 'sm':
        return 'text-xs sm:text-sm';
      case 'lg':
        return 'text-base sm:text-lg';
      case 'base':
      default:
        return 'text-sm sm:text-base';
    }
  };

  return (
    <article
      id={article.id}
      className="paper-container relative bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl shadow-xs p-6 sm:p-8 lg:p-10 mb-12 transition-all print:border print:border-stone-300 print:rounded-none print:p-0 print:mb-8"
    >
      {/* Decorative Geometric Top Accent Bar with Cutout Shape */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-stone-400 via-stone-800 to-stone-500 dark:from-stone-600 dark:via-stone-200 dark:to-stone-700 rounded-t-2xl print:hidden" />

      {/* Header Band: Paper Order, Status, and DOI Affordances */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-stone-200 dark:border-stone-800">
        <div className="flex items-center gap-3">
          {/* Geometric Hexagon/Diamond Shaped Paper Badge */}
          <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-stone-900 text-stone-100 dark:bg-stone-100 dark:text-stone-900 font-editorial-sans font-bold text-sm tracking-wider shadow-xs">
            0{article.orderNumber}
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-widest font-semibold text-stone-500 dark:text-stone-400">
              Peer-Reviewed Study No. {article.orderNumber} of 04
            </div>
            <div className="text-xs font-mono text-stone-600 dark:text-stone-400">
              Publication: {article.publicationYear}
            </div>
          </div>
        </div>

        {/* DOI Pill & Direct Link */}
        <div className="flex items-center gap-2">
          <a
            href={article.doiLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 text-xs font-mono flex items-center gap-1.5 transition-colors"
            title="Open original journal publication"
          >
            <span>DOI Link</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={() => copyToClipboard(article.doiLink, `doi-${article.id}`)}
            className="p-1.5 rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-600 dark:text-stone-400 text-xs flex items-center gap-1 transition-colors no-print"
            title="Copy DOI URL"
          >
            {copiedType === `doi-${article.id}` ? (
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* ARTICLE TOPIC / MAIN TITLE (High-contrast, bold, aligned) */}
      <div className="my-6">
        <div className="text-xs uppercase tracking-widest text-stone-600 dark:text-stone-400 font-bold mb-1.5 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-stone-700 dark:bg-stone-300"></span>
          <span>ARTICLE TOPIC</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-editorial-serif font-bold text-stone-900 dark:text-stone-100 leading-snug">
          {article.topic}
        </h2>

        {/* Verified Journal & Link Reference Bar */}
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-600 dark:text-stone-400 border-l-2 border-stone-300 dark:border-stone-700 pl-3">
          <span className="font-medium text-stone-900 dark:text-stone-200">{article.journal}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-stone-500 break-all">{article.doiDisplay}</span>
        </div>
      </div>

      {/* SECTION 1: CONCEPTUAL DEFINITION OF ACADEMIC STRESS */}
      <section className="my-8">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200">
            <Quote className="w-4 h-4" />
          </div>
          <h3 className="text-base sm:text-lg font-bold font-editorial-sans text-stone-900 dark:text-stone-100 uppercase tracking-wide">
            1. Conceptual Definition of Academic Stress
          </h3>
        </div>

        {/* Illuminated Definition Block */}
        <div className="bg-stone-50 dark:bg-stone-800/40 border border-stone-200 dark:border-stone-700/80 rounded-xl p-5 sm:p-6 relative overflow-hidden">
          {/* Subtle Background Watermark Graphic Shape */}
          <div className="absolute -right-4 -bottom-4 text-stone-200/50 dark:text-stone-800/40 select-none pointer-events-none">
            <Quote className="w-32 h-32" />
          </div>

          <p
            className={`font-editorial-serif italic text-stone-800 dark:text-stone-200 leading-relaxed text-justify relative z-10 ${getFontSizeClass()}`}
          >
            "{article.conceptualDefinition}"
          </p>
        </div>
      </section>

      {/* SECTION 2: ABSTRACT */}
      <section className="my-8">
        <div className="flex items-center justify-between gap-4 mb-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200">
              <BookOpen className="w-4 h-4" />
            </div>
            <h3 className="text-base sm:text-lg font-bold font-editorial-sans text-stone-900 dark:text-stone-100 uppercase tracking-wide">
              2. Abstract
            </h3>
          </div>
          <button
            onClick={() => copyToClipboard(article.abstract, `abstract-${article.id}`)}
            className="text-xs text-stone-500 hover:text-stone-900 dark:hover:text-stone-200 flex items-center gap-1 transition-colors no-print"
            title="Copy abstract text"
          >
            {copiedType === `abstract-${article.id}` ? (
              <>
                <Check className="w-3 h-3 text-emerald-600" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Copy Abstract</span>
              </>
            )}
          </button>
        </div>

        {/* Styled Abstract Prose with Editorial Cadence */}
        <div className="border-t border-b border-stone-200 dark:border-stone-800 py-4 my-2">
          <p
            className={`font-editorial-sans text-stone-700 dark:text-stone-300 leading-relaxed text-justify first-letter:text-4xl first-letter:font-editorial-serif first-letter:font-bold first-letter:text-stone-900 dark:first-letter:text-stone-100 first-letter:float-left first-letter:mr-2.5 first-letter:mt-0.5 ${getFontSizeClass()}`}
          >
            {article.abstract}
          </p>
        </div>

        {/* Research Study Profile Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 text-xs">
          <div className="p-3 rounded-lg bg-stone-100/70 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700/60">
            <span className="font-semibold text-stone-900 dark:text-stone-100 block mb-0.5">Methodology:</span>
            <span className="text-stone-600 dark:text-stone-400">{article.methodology}</span>
          </div>
          <div className="p-3 rounded-lg bg-stone-100/70 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700/60">
            <span className="font-semibold text-stone-900 dark:text-stone-100 block mb-0.5">Sample / Population:</span>
            <span className="text-stone-600 dark:text-stone-400">{article.sampleSize}</span>
          </div>
          <div className="p-3 rounded-lg bg-stone-100/70 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700/60">
            <span className="font-semibold text-stone-900 dark:text-stone-100 block mb-0.5">Institutional Scope:</span>
            <span className="text-stone-600 dark:text-stone-400">{article.location}</span>
          </div>
        </div>
      </section>

      {/* SECTION 3: AUTHORS */}
      <section className="my-8">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200">
            <Users className="w-4 h-4" />
          </div>
          <h3 className="text-base sm:text-lg font-bold font-editorial-sans text-stone-900 dark:text-stone-100 uppercase tracking-wide">
            3. Authors
          </h3>
        </div>

        {/* Structured Author Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {article.authors.map((author, idx) => (
            <div
              key={idx}
              className={`p-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                author.isCorresponding
                  ? 'bg-amber-50/70 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800/60'
                  : 'bg-stone-50 dark:bg-stone-800/40 border-stone-200 dark:border-stone-800'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold font-mono ${
                    author.isCorresponding
                      ? 'bg-amber-700 text-white dark:bg-amber-500 dark:text-stone-950'
                      : 'bg-stone-200 dark:bg-stone-700 text-stone-700 dark:text-stone-200'
                  }`}
                >
                  {author.name.charAt(0)}
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-semibold text-stone-900 dark:text-stone-100">
                    {author.name}
                  </div>
                  {author.role && (
                    <div className="text-[11px] font-medium text-amber-800 dark:text-amber-300 flex items-center gap-1">
                      <FileCheck className="w-3 h-3" />
                      <span>{author.role}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: CITATION (APA 7th Edition) */}
      <section className="my-8">
        <div className="flex items-center justify-between gap-4 mb-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200">
              <Quote className="w-4 h-4" />
            </div>
            <h3 className="text-base sm:text-lg font-bold font-editorial-sans text-stone-900 dark:text-stone-100 uppercase tracking-wide">
              4. Citation (APA 7th Edition)
            </h3>
          </div>
          <button
            onClick={() => copyToClipboard(article.citation.apaFull, `cit-${article.id}`)}
            className="px-2.5 py-1 rounded-md bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-xs font-medium text-stone-700 dark:text-stone-300 flex items-center gap-1.5 transition-colors no-print"
            title="Copy full bibliographic reference"
          >
            {copiedType === `cit-${article.id}` ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Copied APA</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Full Reference</span>
              </>
            )}
          </button>
        </div>

        {/* Full Bibliographic APA Citation Box */}
        <div className="p-4 sm:p-5 rounded-xl bg-stone-100/80 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700">
          <div className="text-xs uppercase font-mono tracking-wider text-stone-500 mb-1">
            Bibliographic Reference:
          </div>
          <p className="font-editorial-sans text-xs sm:text-sm text-stone-900 dark:text-stone-100 leading-relaxed font-mono">
            {article.citation.apaFull}
          </p>

          {/* In-Text Citation (Parenthetical & Narrative) */}
          {(article.citation.parenthetical || article.citation.narrative) && (
            <div className="mt-4 pt-3 border-t border-stone-200 dark:border-stone-700/80 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {article.citation.parenthetical && (
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
                  <div>
                    <span className="text-stone-500 block text-[10px] uppercase font-semibold">Parenthetical:</span>
                    <span className="font-mono font-medium text-stone-800 dark:text-stone-200">{article.citation.parenthetical}</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(article.citation.parenthetical!, `par-${article.id}`)}
                    className="p-1 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 no-print"
                    title="Copy parenthetical citation"
                  >
                    {copiedType === `par-${article.id}` ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              )}

              {article.citation.narrative && (
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
                  <div>
                    <span className="text-stone-500 block text-[10px] uppercase font-semibold">Narrative:</span>
                    <span className="font-mono font-medium text-stone-800 dark:text-stone-200">{article.citation.narrative}</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(article.citation.narrative!, `nar-${article.id}`)}
                    className="p-1 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 no-print"
                    title="Copy narrative citation"
                  >
                    {copiedType === `nar-${article.id}` ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 5: ANALYTICAL SYNTHESIS (Key Causes, Consequences, Recommendations) */}
      <section className="mt-8 pt-6 border-t border-stone-200 dark:border-stone-800 print-avoid-break">
        <div className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 font-semibold mb-3">
          Key Stressors & Findings Breakdown
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {/* Key Causes */}
          <div className="p-4 rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200/60 dark:border-rose-900/40">
            <div className="flex items-center gap-1.5 font-bold text-rose-900 dark:text-rose-300 mb-2">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Identified Causes / Stressors:</span>
            </div>
            <ul className="space-y-1.5 text-rose-950 dark:text-rose-200/90 list-disc list-inside">
              {article.keyCauses.map((cause, cIdx) => (
                <li key={cIdx} className="leading-snug">{cause}</li>
              ))}
            </ul>
          </div>

          {/* Key Consequences */}
          <div className="p-4 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40">
            <div className="flex items-center gap-1.5 font-bold text-amber-900 dark:text-amber-300 mb-2">
              <Activity className="w-3.5 h-3.5" />
              <span>Consequences & Manifestations:</span>
            </div>
            <ul className="space-y-1.5 text-amber-950 dark:text-amber-200/90 list-disc list-inside">
              {article.keyConsequences.map((conseq, cqIdx) => (
                <li key={cqIdx} className="leading-snug">{conseq}</li>
              ))}
            </ul>
          </div>

          {/* Institutional Recommendation */}
          <div className="p-4 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900/40">
            <div className="flex items-center gap-1.5 font-bold text-emerald-900 dark:text-emerald-300 mb-2">
              <Lightbulb className="w-3.5 h-3.5" />
              <span>Institutional Recommendation:</span>
            </div>
            <p className="text-emerald-950 dark:text-emerald-200/90 leading-relaxed">
              {article.institutionalRecommendation}
            </p>
          </div>
        </div>
      </section>

      {/* ELEGANT ARCHITECTURAL DIVIDER LINE BETWEEN PAPERS */}
      {!isLast && (
        <div className="mt-12 pt-8 flex items-center justify-center gap-4 text-stone-300 dark:text-stone-700 print:hidden">
          <div className="h-px bg-stone-300 dark:bg-stone-700 flex-1" />
          <div className="flex items-center gap-1.5 text-stone-400 dark:text-stone-500 text-xs font-serif">
            <span>✦</span>
            <span className="font-mono text-[10px] tracking-widest uppercase">End of Paper 0{article.orderNumber}</span>
            <span>✦</span>
          </div>
          <div className="h-px bg-stone-300 dark:bg-stone-700 flex-1" />
        </div>
      )}
    </article>
  );
};
