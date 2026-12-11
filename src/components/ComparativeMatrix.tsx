import React from 'react';
import { ACADEMIC_ARTICLES } from '../data/academicArticles';
import { ExternalLink, CheckCircle } from 'lucide-react';

export const ComparativeMatrix: React.FC = () => {
  return (
    <div className="paper-container bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl shadow-xs p-6 sm:p-8 lg:p-10 mb-12">
      {/* Matrix Header */}
      <div className="border-b border-stone-200 dark:border-stone-800 pb-5 mb-6">
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-stone-500 dark:text-stone-400 mb-1">
          <span>Cross-Study Synthesis</span>
          <span aria-hidden="true">·</span>
          <span>4 Empirical Investigations</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-editorial-serif font-bold text-stone-900 dark:text-stone-100">
          Comparative Academic Matrix & Literature Review
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-stone-600 dark:text-stone-400 max-w-3xl leading-relaxed">
          Structured side-by-side synthesis contrasting conceptual models, core stressors, physical & psychological consequences, methodologies, and proposed institutional remedies across all 4 research papers.
        </p>
      </div>

      {/* Responsive Comparative Table */}
      <div className="overflow-x-auto -mx-4 sm:mx-0">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-stone-300 dark:border-stone-700 bg-stone-100/70 dark:bg-stone-800/80 text-stone-900 dark:text-stone-100 font-semibold uppercase tracking-wider font-mono">
              <th className="p-3.5 w-12 text-center">#</th>
              <th className="p-3.5 min-w-[200px]">Article Topic & Citation</th>
              <th className="p-3.5 min-w-[240px]">Conceptual Definition Core</th>
              <th className="p-3.5 min-w-[200px]">Primary Stressors / Causes</th>
              <th className="p-3.5 min-w-[200px]">Consequences & Symptoms</th>
              <th className="p-3.5 min-w-[170px]">Methodology & Cohort</th>
              <th className="p-3.5 min-w-[180px]">Institutional Recommendation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-200 dark:divide-stone-800 text-stone-700 dark:text-stone-300">
            {ACADEMIC_ARTICLES.map((article) => (
              <tr
                key={article.id}
                className="hover:bg-stone-50 dark:hover:bg-stone-800/40 transition-colors align-top"
              >
                {/* Index Shape */}
                <td className="p-3.5 text-center font-mono font-bold text-stone-900 dark:text-stone-100">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-stone-200 dark:bg-stone-800 text-xs">
                    0{article.orderNumber}
                  </span>
                </td>

                {/* Topic & DOI */}
                <td className="p-3.5">
                  <div className="font-semibold text-stone-900 dark:text-stone-100 mb-1 font-editorial-serif leading-snug">
                    {article.topic}
                  </div>
                  <div className="text-[11px] font-mono text-stone-500 mb-2">
                    {article.citation.parenthetical || article.citation.apaFull.split('.')[0]}
                  </div>
                  <a
                    href={article.doiLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] text-blue-600 dark:text-blue-400 hover:underline font-mono"
                  >
                    <span>View DOI</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </td>

                {/* Definition Extract */}
                <td className="p-3.5 italic text-stone-600 dark:text-stone-300 text-[11px] leading-relaxed">
                  "{article.conceptualDefinition.slice(0, 185)}..."
                </td>

                {/* Causes */}
                <td className="p-3.5">
                  <ul className="space-y-1 list-disc list-inside text-[11px]">
                    {article.keyCauses.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </td>

                {/* Consequences */}
                <td className="p-3.5">
                  <ul className="space-y-1 list-disc list-inside text-[11px]">
                    {article.keyConsequences.map((cq, i) => (
                      <li key={i}>{cq}</li>
                    ))}
                  </ul>
                </td>

                {/* Methodology */}
                <td className="p-3.5 text-[11px]">
                  <div className="font-medium text-stone-900 dark:text-stone-100">{article.methodology}</div>
                  <div className="text-stone-500 mt-1 font-mono">{article.sampleSize}</div>
                  <div className="text-stone-400 text-[10px] mt-0.5">{article.location}</div>
                </td>

                {/* Recommendation */}
                <td className="p-3.5 text-[11px] leading-relaxed text-stone-800 dark:text-stone-200 bg-stone-50/50 dark:bg-stone-800/30 rounded-lg">
                  <div className="flex items-start gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{article.institutionalRecommendation}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
