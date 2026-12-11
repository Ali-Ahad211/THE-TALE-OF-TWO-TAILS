import React from 'react';
import { BookOpen, Heart, ArrowRight, Sparkles } from 'lucide-react';

interface FinalCTAProps {
  onOpenStoryReader: () => void;
  onOpenSupport: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({
  onOpenStoryReader,
  onOpenSupport,
}) => {
  return (
    <section className="relative w-full py-28 md:py-40 overflow-hidden bg-[#075B50]">
      {/* Background Illustrated Sunset Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/gallery_peaceful_sunrise_1796987179798.jpg"
          alt="Peaceful Sunrise Horizon"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-25 filter blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#075B50] via-[#075B50]/80 to-[#075B50]" />
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 text-center relative z-10">
        {/* Subtle kicker */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFC75A]/20 border border-[#FFC75A]/30 text-[#FFC75A] text-xs font-bold uppercase tracking-widest mb-6">
          <Sparkles className="w-4 h-4 text-[#F58B24]" />
          <span>The Next Chapter Awaits</span>
        </div>

        {/* Heading */}
        <h2 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#FFF2D8] tracking-tight leading-[0.96] drop-shadow-lg">
          THE ROAD DOESN’T
          <br />
          <span className="text-[#FFC75A]">END HERE.</span>
        </h2>

        {/* Subheading */}
        <p className="mt-6 max-w-2xl mx-auto text-base sm:text-xl text-[#FFF2D8]/90 font-medium leading-relaxed">
          A world of stories deserves a world of understanding. Carry the spirit of Barnaby and
          Milo into your everyday interactions with humans, animals, and the earth.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-5">
          <button
            onClick={onOpenStoryReader}
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#F58B24] hover:bg-[#FFC75A] text-[#192321] font-display text-lg tracking-wide shadow-xl hover:shadow-2xl transition-all duration-200 transform hover:-translate-y-1 active:translate-y-0 cursor-pointer"
          >
            <BookOpen className="w-5 h-5" />
            <span>DISCOVER OUR STORY</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onOpenSupport}
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#104F46] hover:bg-[#398B78] border border-[#FFC75A]/40 text-[#FFF2D8] font-display text-lg tracking-wide shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1 active:translate-y-0 cursor-pointer"
          >
            <Heart className="w-5 h-5 text-[#FFC75A] fill-current" />
            <span>SUPPORT THE MOVEMENT</span>
          </button>
        </div>

        {/* Reassurance note */}
        <div className="mt-8 text-xs text-[#FFF2D8]/60 font-mono tracking-wider">
          Over 24,000 travelers have signed the Understanding Pledge across 48 countries.
        </div>
      </div>
    </section>
  );
};
