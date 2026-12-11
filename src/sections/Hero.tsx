import React, { useEffect, useState } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';

interface HeroProps {
  onStartScroll: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartScroll }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-screen min-h-[640px] flex flex-col justify-between items-center text-center px-4 pt-28 pb-10 pointer-events-none select-none z-10">
      {/* Top Hero Text Group */}
      <div
        className={`max-w-4xl mx-auto flex flex-col items-center transition-all duration-1000 ease-out ${
          mounted
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 -translate-y-8 scale-95'
        }`}
      >
        {/* Small Heading / Kicker */}
        <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 text-xs md:text-sm font-semibold tracking-widest uppercase text-[#FFC75A] drop-shadow-sm">
          <span>FROM TRUCK BUDDIES TO SEPARATE WORLDS</span>
        </div>

        {/* Main Hand-Drawn Display Heading */}
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-[#FFF2D8] tracking-tight leading-[0.92] drop-shadow-[0_6px_12px_rgba(7,91,80,0.6)]">
          <span className="block transform hover:rotate-[-1deg] transition-transform">
            THE TALE OF
          </span>
          <span className="block text-[#FFC75A] transform hover:rotate-[1deg] transition-transform">
            TWO TAILS
          </span>
        </h1>

        {/* Small Editorial Subtitle */}
        <p className="mt-4 max-w-xl text-sm md:text-base text-[#FFF2D8]/90 font-medium leading-relaxed drop-shadow-sm">
          A cinematic journey of friendship, different paths, and the golden bridges
          that bring two wandering souls back together.
        </p>
      </div>

      {/* Bottom Scroll Prompt */}
      <div
        className={`flex flex-col items-center gap-2 pointer-events-auto transition-all duration-1000 delay-500 ease-out ${
          mounted
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-6'
        }`}
      >
        <button
          onClick={onStartScroll}
          className="group flex flex-col items-center gap-2 text-xs uppercase tracking-widest text-[#FFC75A] font-bold cursor-pointer hover:text-[#FFF2D8] transition-colors"
          aria-label="Scroll down to begin story"
        >
          <span className="text-[11px] font-mono tracking-widest">
            SCROLL TO BEGIN
          </span>
          <div className="w-8 h-8 rounded-full border border-[#FFC75A]/40 flex items-center justify-center group-hover:border-[#FFC75A] group-hover:bg-[#FFC75A]/10 transition-all animate-bounce">
            <ChevronDown className="w-4 h-4 text-[#FFC75A]" />
          </div>
        </button>
      </div>
    </div>
  );
};
