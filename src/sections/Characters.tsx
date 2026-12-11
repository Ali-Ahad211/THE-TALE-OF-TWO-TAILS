import React, { useState } from 'react';
import { Sparkles, Compass, Shield, Wind, Eye, Heart } from 'lucide-react';

interface Character {
  id: string;
  name: string;
  alias: string;
  species: string;
  image: string;
  accessory: string;
  personality: string;
  favoriteView: string;
  quote: string;
  traits: string[];
  backstory: string;
  perspective: string;
  accentColor: string;
  secondaryColor: string;
}

const charactersData: Character[] = [
  {
    id: 'barnaby',
    name: 'BARNABY',
    alias: 'The Open-Hearted Wanderer',
    species: 'Golden Retriever Hound',
    image: '/src/assets/images/character_barnaby_hound_1796987181137.jpg',
    accessory: 'Sun-Bleached Orange Bandana',
    personality: 'Optimistic, gregarious, instinctively trusting, embraces the physical joy of the moment.',
    favoriteView: 'The golden valley breeze rushing through cedar truck bed rails.',
    quote: '“The road doesn’t ask where you came from, only that you enjoy the journey together.”',
    traits: ['Unconditional Empathy', 'Boundless Curiosity', 'Warm Presence', 'Intuitive Courage'],
    backstory:
      'Born on an open farmland homestead, Barnaby spent his youth chasing dust devils and greeting every passing pickup truck. He views the world as a vast gathering of friends he hasn’t met yet, believing that differences in species, stride, or silence are simply melodies waiting to harmonize.',
    perspective:
      'To Barnaby, friendship is an open door. He doesn’t need Milo to be loud or excitable; he values Milo’s quiet watchfulness just as much as his own exuberant joy.',
    accentColor: '#F58B24',
    secondaryColor: '#FFC75A',
  },
  {
    id: 'milo',
    name: 'MILO',
    alias: 'The Observant Navigator',
    species: 'High-Altitude Mountain Fox',
    image: '/src/assets/images/character_milo_fox_1796987181614.jpg',
    accessory: 'Hand-Knitted Soft Teal Scarf',
    personality: 'Reflective, astute, watchful, values quiet harmony and deep contemplation.',
    favoriteView: 'First light breaking over mist-covered pine ridges.',
    quote: '“We do not need to walk the exact same footprints to honor the same horizon.”',
    traits: ['Steadfast Loyalty', 'Keen Perception', 'Thoughtful Restraint', 'Quiet Grace'],
    backstory:
      'Raised along the jagged stone ledges of Whispering Ridge, Milo learned to read weather shifts in the quiver of pine needles. Often misunderstood as aloof or distant by lowland animals, Milo possesses a fierce loyalty and an artistic eye for the hidden patterns of life.',
    perspective:
      'Milo teaches that true empathy means respecting another’s need for distance without taking it as rejection. In Barnaby, he found a friend whose warm heart never demands that the quiet fox become anything other than himself.',
    accentColor: '#398B78',
    secondaryColor: '#547C85',
  },
];

export const Characters: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Record<string, 'story' | 'traits' | 'perspective'>>({
    barnaby: 'story',
    milo: 'story',
  });

  const [mouseOffsets, setMouseOffsets] = useState<Record<string, { x: number; y: number }>>({
    barnaby: { x: 0, y: 0 },
    milo: { x: 0, y: 0 },
  });

  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>,
    charId: string
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20;
    setMouseOffsets((prev) => ({ ...prev, [charId]: { x, y } }));
  };

  const handleMouseLeave = (charId: string) => {
    setMouseOffsets((prev) => ({ ...prev, [charId]: { x: 0, y: 0 } }));
  };

  return (
    <section id="characters" className="w-full py-24 md:py-32 bg-[#075B50] relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F58B24]/10 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#398B78]/20 rounded-full blur-3xl translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFC75A]/20 border border-[#FFC75A]/30 text-[#FFC75A] text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-4 h-4" />
            <span>The Souls On Board</span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#FFF2D8] tracking-tight leading-tight">
            MEET THE COMPANIONS
          </h2>

          <p className="mt-4 text-base md:text-lg text-[#FFF2D8]/80 leading-relaxed font-medium">
            Two distinct lives brought together by an old pickup truck. Different in nature,
            temperament, and heritage, yet united by mutual reverence for the road.
          </p>
        </div>

        {/* Character Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-14">
          {charactersData.map((char) => {
            const currentTab = activeTab[char.id];
            const offset = mouseOffsets[char.id];

            return (
              <div
                key={char.id}
                onMouseMove={(e) => handleMouseMove(e, char.id)}
                onMouseLeave={() => handleMouseLeave(char.id)}
                className="group relative rounded-3xl bg-[#104F46]/80 backdrop-blur-md border border-[#398B78]/40 overflow-hidden shadow-2xl transition-all duration-300 hover:border-[#FFC75A]/60 flex flex-col"
                style={{
                  transform: `perspective(1000px) rotateY(${offset.x * 0.4}deg) rotateX(${offset.y * 0.4}deg)`,
                }}
              >
                {/* Top Image Banner */}
                <div className="relative w-full aspect-square sm:aspect-[4/3] overflow-hidden bg-[#075B50]">
                  <img
                    src={char.image}
                    alt={char.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Subtle Gradient Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#104F46] via-[#104F46]/20 to-transparent" />

                  {/* Character Identity Badges */}
                  <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
                    <div>
                      <span className="text-xs uppercase font-mono tracking-widest text-[#FFC75A] font-bold block">
                        {char.species}
                      </span>
                      <h3 className="font-display text-3xl sm:text-4xl text-[#FFF2D8] drop-shadow-md">
                        {char.name}
                      </h3>
                    </div>

                    <div
                      className="px-3 py-1 rounded-full text-xs font-bold text-[#192321] tracking-wide shadow-md"
                      style={{ backgroundColor: char.accentColor }}
                    >
                      {char.accessory}
                    </div>
                  </div>
                </div>

                {/* Character Content Body */}
                <div className="p-6 md:p-8 flex flex-col flex-1 justify-between gap-6">
                  {/* Quote */}
                  <blockquote className="italic text-sm md:text-base text-[#FFF2D8]/95 border-l-2 border-[#FFC75A] pl-4 py-1 leading-relaxed">
                    {char.quote}
                  </blockquote>

                  {/* Tab Selector */}
                  <div className="flex items-center gap-2 p-1 bg-[#075B50]/60 rounded-xl border border-[#398B78]/30">
                    {(['story', 'traits', 'perspective'] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() =>
                          setActiveTab((prev) => ({ ...prev, [char.id]: tab }))
                        }
                        className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                          currentTab === tab
                            ? 'bg-[#FFC75A] text-[#192321] shadow-sm'
                            : 'text-[#FFF2D8]/70 hover:text-[#FFF2D8]'
                        }`}
                      >
                        {tab === 'story'
                          ? 'Backstory'
                          : tab === 'traits'
                          ? 'Key Traits'
                          : 'Perspective'}
                      </button>
                    ))}
                  </div>

                  {/* Tab Content Panels */}
                  <div className="min-h-[140px] text-sm text-[#FFF2D8]/90 leading-relaxed">
                    {currentTab === 'story' && (
                      <p className="animate-fadeIn">{char.backstory}</p>
                    )}

                    {currentTab === 'traits' && (
                      <div className="grid grid-cols-2 gap-3 animate-fadeIn">
                        {char.traits.map((trait, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 p-2.5 rounded-xl bg-[#075B50]/50 border border-[#398B78]/30"
                          >
                            <Sparkles
                              className="w-4 h-4 shrink-0"
                              style={{ color: char.accentColor }}
                            />
                            <span className="font-semibold text-xs text-[#FFF2D8]">
                              {trait}
                            </span>
                          </div>
                        ))}
                        <div className="col-span-2 mt-2 p-2.5 rounded-xl bg-[#075B50]/30 border border-[#398B78]/20 flex items-start gap-2">
                          <Eye
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: char.accentColor }}
                          />
                          <span className="text-xs text-[#FFC75A] italic">
                            Favorite view: {char.favoriteView}
                          </span>
                        </div>
                      </div>
                    )}

                    {currentTab === 'perspective' && (
                      <p className="animate-fadeIn">{char.perspective}</p>
                    )}
                  </div>

                  {/* Bottom Companion Meter */}
                  <div className="pt-4 border-t border-[#398B78]/40 flex items-center justify-between text-xs text-[#FFF2D8]/70">
                    <span className="flex items-center gap-1.5">
                      <Heart className="w-3.5 h-3.5 text-[#F58B24] fill-current" />
                      Shared Bond: Unbreakable
                    </span>
                    <span className="font-mono text-[#FFC75A]">
                      Mile 0 → Mile 160
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* The Harmony of Contrasts Callout */}
        <div className="mt-14 max-w-3xl mx-auto p-6 md:p-8 rounded-3xl bg-[#104F46]/60 border border-[#398B78]/40 text-center">
          <h4 className="font-display text-2xl text-[#FFC75A] mb-2">
            THE HARMONY OF CONTRASTS
          </h4>
          <p className="text-sm md:text-base text-[#FFF2D8]/90 leading-relaxed">
            Where Barnaby leaps, Milo observes. Where Milo finds solace in stillness, Barnaby
            ignites momentum. They do not dilute each other’s natures; their journey proves that
            living beings thrive most when celebrated for exactly who they are.
          </p>
        </div>
      </div>
    </section>
  );
};
