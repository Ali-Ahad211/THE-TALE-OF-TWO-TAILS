import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Compass, Sparkles } from 'lucide-react';
import { StoryCanvas } from '../scenes/StoryCanvas';
import { StoryProgress } from '../components/StoryProgress';

gsap.registerPlugin(ScrollTrigger);

interface JourneyStoryProps {
  onExploreMessage: () => void;
  onSceneChange?: (sceneIndex: number) => void;
}

export const storyScenesData = [
  {
    id: 1,
    tag: 'SCENE 01 — THE JOURNEY BEGINS',
    heading: 'EVERY JOURNEY\nSTARTS SOMEWHERE.',
    body: 'Under the vast teal sky, the vintage green pickup hums to life. Ahead lies an untamed highway painted in golden hour sunlight—an open invitation to discover what lies beyond the horizon.',
    details: 'Barnaby’s tail rhythmically taps the wooden bed rails as warm desert winds swirl past.',
    align: 'left',
  },
  {
    id: 2,
    tag: 'SCENE 02 — TWO DIFFERENT WORLDS',
    heading: 'TWO WORLDS.\nTWO DIFFERENT STORIES.',
    body: 'As the highway carves deeper into the territory, the land fractures into two distinct realms. To the left, sun-drenched golden wheat fields stretch in endless warmth; to the right, deep emerald pines and misty crags rise in quiet majesty.',
    details: 'Two worlds side by side, distinct yet sharing the exact same earth.',
    align: 'right',
  },
  {
    id: 3,
    tag: 'SCENE 03 — THE TRUCK BUDDIES',
    heading: 'DIFFERENT PATHS.\nONE SHARED ROAD.',
    body: 'Barnaby the hound leans eagerly over the wooden sideboard, greeting every gust of wind with a wide grin. Beside him, Milo the mountain fox wraps his teal scarf tight, watching the shadows with quiet curiosity.',
    details: 'They speak different languages of instinct, yet share the same destination.',
    align: 'left',
  },
  {
    id: 4,
    tag: 'SCENE 04 — THE ROAD GETS ROUGH',
    heading: 'NOT EVERY ROAD\nIS EASY.',
    body: 'Smooth asphalt gives way to cracked sandstone and rugged mountain switchbacks. Heavy amber dust plumes rise behind spinning wheels as the suspension groans over jagged boulders.',
    details: 'True companionship is not tested in calm valleys, but through the jolts and ruts.',
    align: 'right',
  },
  {
    id: 5,
    tag: 'SCENE 05 — TWO SEPARATE PATHS',
    heading: 'SOMETIMES\nPATHS DIVIDE.',
    body: 'The road forks in two. One trail curves toward the sunlit lowland orchard; the other ascends into the solitary mountain peak. The truck slows to a halt at the junction as a quiet hesitation settles between them.',
    details: 'Neither path is wrong, but choice brings the bittersweet pain of separation.',
    align: 'left',
  },
  {
    id: 6,
    tag: 'SCENE 06 — A DIFFERENT PERSPECTIVE',
    heading: 'WHAT IF WE SAW\nTHE WORLD DIFFERENTLY?',
    body: 'Looking across the dividing canyon as the morning sun casts long golden bridges of light, an epiphany dawns: Difference is not a boundary to fear, but a landscape to cherish.',
    details: 'Empathy doesn’t require following the same trail—only holding respect for where others walk.',
    align: 'center',
  },
  {
    id: 7,
    tag: 'SCENE 07 — THE FINAL DESTINATION',
    heading: 'ONE WORLD.\nMANY STORIES.',
    body: 'At the sweeping summit plateau, the roads reconvene beneath an explosion of golden dawn. Barnaby and Milo stand side by side again, their shared journey forever etched in memory.',
    details: 'We share one world. Our stories become richer when we listen to each other’s tails.',
    align: 'center',
    hasCta: true,
  },
];

export const JourneyStory: React.FC<JourneyStoryProps> = ({
  onExploreMessage,
  onSceneChange,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.5,
      onUpdate: (self) => {
        const prog = self.progress;
        setScrollProgress(prog);

        // Map progress (0 to 1) to scenes 0 through 6
        const sceneIdx = Math.min(
          storyScenesData.length - 1,
          Math.floor(prog * storyScenesData.length)
        );
        setCurrentSceneIndex(sceneIdx);
        if (onSceneChange) {
          onSceneChange(sceneIdx);
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, [onSceneChange]);

  const handleSelectScene = (sceneIndex: number) => {
    if (!containerRef.current) return;
    const totalHeight = containerRef.current.offsetHeight - window.innerHeight;
    const targetScroll =
      containerRef.current.offsetTop +
      (sceneIndex / (storyScenesData.length - 1)) * totalHeight;

    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="story"
      ref={containerRef}
      className="relative w-full h-[700vh] bg-[#075B50]"
    >
      {/* Pinned Sticky Viewport holding 3D Scene and Narrative HUD */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        {/* 3D WebGL Canvas Layer */}
        <div className="absolute inset-0 z-0">
          <StoryCanvas scrollProgress={scrollProgress} />
        </div>

        {/* Right-Side Vertical Story Progress Navigation */}
        <StoryProgress
          currentScene={currentSceneIndex}
          onSelectScene={handleSelectScene}
          isVisible={true}
        />

        {/* Cinematic Narrative Text Overlays */}
        {storyScenesData.map((scene, idx) => {
          // Calculate visibility window for each scene
          const sceneStep = 1 / storyScenesData.length;
          const sceneStart = idx * sceneStep;
          const sceneCenter = sceneStart + sceneStep / 2;
          const dist = Math.abs(scrollProgress - sceneCenter);
          const opacity = Math.max(0, 1 - dist / (sceneStep * 0.7));

          // If totally invisible, don't show to avoid obstructing clicks
          if (opacity < 0.05) return null;

          const isLeft = scene.align === 'left';
          const isRight = scene.align === 'right';
          const isCenter = scene.align === 'center';

          return (
            <div
              key={scene.id}
              style={{ opacity }}
              className={`absolute top-0 bottom-0 left-0 right-0 z-20 pointer-events-none flex flex-col justify-center px-6 md:px-16 transition-opacity duration-200 ${
                isCenter
                  ? 'items-center text-center'
                  : isRight
                  ? 'items-end text-right'
                  : 'items-start text-left'
              }`}
            >
              <div
                className={`max-w-xl p-6 md:p-8 rounded-3xl bg-[#075B50]/80 backdrop-blur-md border border-[#398B78]/40 shadow-2xl pointer-events-auto transform transition-transform duration-300 ${
                  isCenter ? 'mx-auto' : ''
                }`}
              >
                {/* Scene Tag */}
                <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-[#FFC75A]/20 border border-[#FFC75A]/40 text-[#FFC75A] text-xs font-bold tracking-wider uppercase">
                  <Compass className="w-3.5 h-3.5" />
                  <span>{scene.tag}</span>
                </div>

                {/* Heading */}
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#FFF2D8] leading-[1.05] tracking-tight whitespace-pre-line drop-shadow-md">
                  {scene.heading}
                </h2>

                {/* Narrative Body */}
                <p className="mt-4 text-sm md:text-base text-[#FFF2D8]/95 leading-relaxed font-medium">
                  {scene.body}
                </p>

                {/* Character / Environmental Observation */}
                <div className="mt-4 pt-3 border-t border-[#398B78]/40 flex items-start gap-2 text-xs md:text-sm text-[#FFC75A] font-medium italic">
                  <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-[#F58B24]" />
                  <span>{scene.details}</span>
                </div>

                {/* Final Scene CTA */}
                {scene.hasCta && (
                  <div className="mt-6">
                    <button
                      onClick={onExploreMessage}
                      className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#F58B24] hover:bg-[#FFC75A] text-[#192321] font-display text-lg tracking-wide shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
                    >
                      <span>EXPLORE OUR MESSAGE</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
