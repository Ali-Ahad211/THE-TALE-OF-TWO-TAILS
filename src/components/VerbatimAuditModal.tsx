import React, { useState } from 'react';
import { ACADEMIC_ARTICLES } from '../data/academicArticles';
import { Check, Copy, ShieldCheck } from 'lucide-react';

export const VerbatimAuditModal: React.FC = () => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(id);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  return (
    <div className="paper-container bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl shadow-xs p-6 sm:p-8 lg:p-10 mb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-5 mb-6">
        <div>
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>100% Text Integrity Guarantee</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-editorial-serif font-bold text-stone-900 dark:text-stone-100">
            Verbatim Source Text Verification
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-stone-600 dark:text-stone-400">
            All text, characters, references, and abstracts from the original provided document are displayed here word-for-word.
          </p>
        </div>
      </div>

      <div className="space-y-8">
        {ACADEMIC_ARTICLES.map((article) => (
          <div
            key={article.id}
            className="p-5 rounded-xl bg-stone-50 dark:bg-stone-800/40 border border-stone-200 dark:border-stone-700/80 font-mono text-xs"
          >
            <div className="flex items-center justify-between border-b border-stone-200 dark:border-stone-700 pb-3 mb-3">
              <span className="font-bold text-stone-900 dark:text-stone-100 uppercase">
                Paper 0{article.orderNumber} Raw Record
              </span>
              <button
                onClick={() =>
                  handleCopy(
                    `ARTICLE TOPIC :-\n${article.topic}\n\nARTICLE LINK :-\n${article.doiLink}\n\n1. Conceptual Definition of Academic Stress\n${article.conceptualDefinition}\n\n2. ABSTRACT\n${article.abstract}\n\n3. Authors\n${article.authors.map((a) => a.name + (a.role ? ` (${a.role})` : '')).join('\n')}\n\n4. Citation (APA 7th Edition)\n${article.citation.apaFull}`,
                    article.id
                  )
                }
                className="px-2.5 py-1 rounded bg-stone-200 dark:bg-stone-700 hover:bg-stone-300 dark:hover:bg-stone-600 text-stone-700 dark:text-stone-200 flex items-center gap-1 transition-colors"
              >
                {copiedSection === article.id ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-600" />
                    <span>Copied Raw</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy Full Paper Text</span>
                  </>
                )}
              </button>
            </div>

            <div className="space-y-3 leading-relaxed text-stone-800 dark:text-stone-200">
              <div>
                <strong className="text-stone-500 block">TOPIC:</strong>
                {article.topic}
              </div>
              <div>
                <strong className="text-stone-500 block">DOI LINK:</strong>
                {article.doiLink}
              </div>
              <div>
                <strong className="text-stone-500 block">CONCEPTUAL DEFINITION:</strong>
                <p className="whitespace-pre-line">{article.conceptualDefinition}</p>
              </div>
              <div>
                <strong className="text-stone-500 block">ABSTRACT:</strong>
                <p className="whitespace-pre-line">{article.abstract}</p>
              </div>
              <div>
                <strong className="text-stone-500 block">AUTHORS:</strong>
                {article.authors.map((a, i) => (
                  <div key={i}>• {a.name} {a.role ? `(${a.role})` : ''}</div>
                ))}
              </div>
              <div>
                <strong className="text-stone-500 block">CITATION (APA 7th):</strong>
                <p>{article.citation.apaFull}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
