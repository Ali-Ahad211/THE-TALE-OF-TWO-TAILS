import React, { useState } from 'react';
import { X, BookOpen, ChevronLeft, ChevronRight, Compass } from 'lucide-react';
import { storyScenesData } from '../sections/JourneyStory';

interface StoryReaderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const chapterArtworks = [
  '/src/assets/images/gallery_golden_desert_1796987176293.jpg',
  '/src/assets/images/gallery_split_worlds_1796987177517.jpg',
  '/src/assets/images/gallery_golden_desert_1796987176293.jpg',
  '/src/assets/images/gallery_rocky_mountains_1796987178846.jpg',
  '/src/assets/images/gallery_split_worlds_1796987177517.jpg',
  '/src/assets/images/gallery_peaceful_sunrise_1796987179798.jpg',
  '/src/assets/images/gallery_peaceful_sunrise_1796987179798.jpg',
];

export const StoryReaderModal: React.FC<StoryReaderModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [currentChapter, setCurrentChapter] = useState(0);

  if (!isOpen) return null;

  const scene = storyScenesData[currentChapter];
  const artwork = chapterArtworks[currentChapter];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#192321]/90 backdrop-blur-md p-4 md:p-8 select-none"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-[#075B50] border border-[#398B78]/60 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#398B78]/40 bg-[#104F46]">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#FFC75A]" />
            <span className="font-display text-lg text-[#FFF2D8]">
              THE ILLUSTRATED CHRONICLES
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-[#FFC75A]">
              Chapter {currentChapter + 1} of {storyScenesData.length}
            </span>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#075B50] text-[#FFF2D8] hover:text-[#FFC75A] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close reader"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Story Content */}
        <div className="overflow-y-auto p-6 md:p-10 flex flex-col gap-6">
          {/* Chapter Artwork */}
          <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden bg-[#075B50] border border-[#398B78]/40 shadow-md">
            <img
              src={artwork}
              alt={scene.tag}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#075B50] via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#192321]/70 text-[#FFC75A] text-xs font-mono">
              <Compass className="w-3.5 h-3.5" />
              <span>{scene.tag}</span>
            </div>
          </div>

          {/* Heading */}
          <h3 className="font-display text-3xl sm:text-4xl text-[#FFF2D8] whitespace-pre-line leading-tight">
            {scene.heading}
          </h3>

          {/* Prose */}
          <p className="text-base sm:text-lg text-[#FFF2D8]/95 leading-relaxed font-serif">
            {scene.body}
          </p>

          {/* Vignette callout */}
          <div className="p-4 rounded-2xl bg-[#104F46]/80 border-l-4 border-[#FFC75A] text-sm text-[#FFC75A] italic leading-relaxed">
            {scene.details}
          </div>
        </div>

        {/* Bottom Pagination Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-[#398B78]/40 bg-[#104F46]">
          <button
            disabled={currentChapter === 0}
            onClick={() => setCurrentChapter((prev) => Math.max(0, prev - 1))}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#075B50] hover:bg-[#398B78] text-xs font-bold text-[#FFF2D8] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous Chapter</span>
          </button>

          {/* Small Dot Indicator */}
          <div className="hidden sm:flex items-center gap-1.5">
            {storyScenesData.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentChapter(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === currentChapter ? 'w-6 bg-[#FFC75A]' : 'bg-[#398B78]/60 hover:bg-[#FFF2D8]'
                }`}
                aria-label={`Jump to Chapter ${i + 1}`}
              />
            ))}
          </div>

          <button
            disabled={currentChapter === storyScenesData.length - 1}
            onClick={() =>
              setCurrentChapter((prev) =>
                Math.min(storyScenesData.length - 1, prev + 1)
              )
            }
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F58B24] hover:bg-[#FFC75A] text-[#192321] text-xs font-bold disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <span>Next Chapter</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
