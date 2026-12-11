import React from 'react';
import { Heart, Globe2, Sparkles, ShieldCheck, SunMedium } from 'lucide-react';

export const OurMessage: React.FC = () => {
  const messageBlocks = [
    {
      number: '01',
      title: 'Every Life Matters',
      tagline: 'Inherent dignity in every living heartbeat',
      body: 'Whether roaming the wild mountain crags or trotting through the farmyard gate, every sentient creature possesses their own universe of feeling, grief, play, and longing. Empathy begins when we stop evaluating others by their utility to us, and start revering them for their own precious existence.',
      icon: Heart,
      accent: '#F58B24',
      reflection: '“A hound’s joyful bark and a fox’s quiet gaze carry the exact same weight in the grand ledger of the wild.”',
    },
    {
      number: '02',
      title: 'Respect Every Being',
      tagline: 'Bridging instinct and coexistence without coercion',
      body: 'Barnaby and Milo did not need to alter their natures to ride side by side. Barnaby remained exuberant and hound-hearted; Milo remained sharp, cautious, and wild. True harmony never demands that another surrender their essence—it offers safety for authentic differences to flourish.',
      icon: ShieldCheck,
      accent: '#398B78',
      reflection: '“Peace is not the absence of difference; it is the reverence of divergence.”',
    },
    {
      number: '03',
      title: 'Share One World',
      tagline: 'A singular fragile earth under one shared sun',
      body: 'The road beneath the old truck belonged neither to dog nor fox, hunter nor prey. The earth belongs to all who walk, crawl, fly, and wander upon it. When we build roads of compassion rather than fences of fear, we pave the way for a gentler, more magnificent world.',
      icon: Globe2,
      accent: '#FFC75A',
      reflection: '“We divide maps into parcels, but the clouds know no borders, and the sun sets equally for all.”',
    },
  ];

  return (
    <section id="message" className="w-full py-28 md:py-36 bg-[#075B50] relative overflow-hidden">
      {/* Subtle radial backdrop glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#F58B24]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 md:mb-28">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFC75A]/20 border border-[#FFC75A]/30 text-[#FFC75A] text-xs font-bold uppercase tracking-widest mb-4">
            <SunMedium className="w-4 h-4" />
            <span>The Moral Horizon</span>
          </div>

          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl text-[#FFF2D8] tracking-tight leading-[1.05]">
            BEYOND DIFFERENCES.
            <br />
            <span className="text-[#FFC75A]">TOWARDS UNDERSTANDING.</span>
          </h2>

          <p className="mt-6 text-base md:text-lg text-[#FFF2D8]/85 leading-relaxed font-medium">
            The Tale of Two Tails is more than an animated highway fable. It is a heartfelt manifesto
            advocating for animal welfare, human empathy, and the timeless truth that every living
            being deserves respect, safety, and a shared seat at the journey of life.
          </p>
        </div>

        {/* Asymmetrical 3-Block Layout */}
        <div className="flex flex-col gap-12 md:gap-16">
          {messageBlocks.map((block, idx) => {
            const Icon = block.icon;
            const isReversed = idx % 2 === 1;

            return (
              <div
                key={block.number}
                className={`flex flex-col ${
                  isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'
                } items-center gap-8 md:gap-12 p-8 md:p-12 rounded-3xl bg-[#104F46]/80 backdrop-blur-md border border-[#398B78]/40 shadow-2xl transition-all duration-300 hover:border-[#FFC75A]/60`}
              >
                {/* Visual Number & Icon Anchor */}
                <div className="w-full lg:w-1/3 flex flex-col items-start justify-between p-6 rounded-2xl bg-[#075B50]/60 border border-[#398B78]/30 min-h-[200px]">
                  <div className="flex items-center justify-between w-full">
                    <span className="font-display text-5xl md:text-6xl text-[#FFC75A]">
                      {block.number}
                    </span>
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-md"
                      style={{ backgroundColor: `${block.accent}25` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: block.accent }} />
                    </div>
                  </div>

                  <div className="mt-6">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#FFC75A] font-bold block mb-1">
                      Guiding Principle
                    </span>
                    <h3 className="font-display text-2xl md:text-3xl text-[#FFF2D8]">
                      {block.title}
                    </h3>
                  </div>
                </div>

                {/* Narrative & Body */}
                <div className="w-full lg:w-2/3 flex flex-col justify-between gap-6">
                  <div>
                    <span className="text-xs font-mono text-[#FFC75A] tracking-wider uppercase font-semibold">
                      {block.tagline}
                    </span>
                    <p className="mt-3 text-base md:text-lg text-[#FFF2D8]/90 leading-relaxed font-medium">
                      {block.body}
                    </p>
                  </div>

                  {/* Highlight Quote */}
                  <div className="p-4 rounded-xl bg-[#075B50]/40 border-l-4 border-[#FFC75A] text-sm md:text-base text-[#FFF2D8] italic">
                    {block.reflection}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
