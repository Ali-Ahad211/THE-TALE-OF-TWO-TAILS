import React from 'react';

interface StoryProgressProps {
  currentScene: number; // 0 to 6
  onSelectScene: (sceneIndex: number) => void;
  isVisible: boolean;
}

const scenes = [
  { index: 0, title: 'A Dusty Journey', num: '01' },
  { index: 1, title: 'Different Worlds', num: '02' },
  { index: 2, title: 'Truck Buddies', num: '03' },
  { index: 3, title: 'Rough Roads', num: '04' },
  { index: 4, title: 'Two Paths', num: '05' },
  { index: 5, title: 'A New Perspective', num: '06' },
  { index: 6, title: 'One World', num: '07' },
];

export const StoryProgress: React.FC<StoryProgressProps> = ({
  currentScene,
  onSelectScene,
  isVisible,
}) => {
  if (!isVisible) return null;

  return (
    <>
      {/* Desktop Vertical Progress Indicator (Pinned Right) */}
      <aside
        aria-label="Story chapter progress"
        className="fixed right-6 md:right-10 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-end pointer-events-auto select-none"
      >
        <div className="relative flex flex-col items-end gap-5 py-2">
          {/* Vertical Connecting Line */}
          <div className="absolute right-[7px] top-3 bottom-3 w-[2px] bg-[#398B78]/40" />

          {/* Animated Gold Fill on the Track */}
          <div
            className="absolute right-[7px] top-3 w-[2px] bg-[#FFC75A] transition-all duration-300"
            style={{
              height: `${(currentScene / (scenes.length - 1)) * 100}%`,
            }}
          />

          {scenes.map((scene) => {
            const isActive = scene.index === currentScene;
            const isPassed = scene.index < currentScene;

            return (
              <button
                key={scene.num}
                onClick={() => onSelectScene(scene.index)}
                className="group flex items-center gap-3.5 focus:outline-none cursor-pointer py-1"
                aria-label={`Jump to Scene ${scene.num}: ${scene.title}`}
              >
                {/* Scene Label (Slides in on hover or when active) */}
                <span
                  className={`text-xs font-medium tracking-wider transition-all duration-300 ${
                    isActive
                      ? 'text-[#FFC75A] opacity-100 font-bold translate-x-0'
                      : 'text-[#FFF2D8]/50 opacity-0 group-hover:opacity-100 group-hover:text-[#FFF2D8] translate-x-2 group-hover:translate-x-0'
                  }`}
                >
                  <span className="font-mono text-[10px] mr-1 opacity-70">
                    {scene.num}
                  </span>
                  — {scene.title}
                </span>

                {/* Circular Marker */}
                <div
                  className={`relative z-10 rounded-full transition-all duration-300 flex items-center justify-center ${
                    isActive
                      ? 'w-4 h-4 bg-[#FFC75A] ring-4 ring-[#FFC75A]/30 shadow-md scale-110'
                      : isPassed
                      ? 'w-3.5 h-3.5 bg-[#F58B24]'
                      : 'w-3 h-3 bg-[#075B50] border-2 border-[#398B78]/70 group-hover:border-[#FFC75A]'
                  }`}
                >
                  {isActive && (
                    <div className="w-1.5 h-1.5 rounded-full bg-[#192321]" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Mobile Horizontal Progress Bar (Fixed Bottom) */}
      <div className="fixed bottom-4 left-4 right-4 z-40 md:hidden bg-[#075B50]/90 backdrop-blur-md border border-[#398B78]/40 rounded-full px-4 py-2.5 flex items-center justify-between shadow-xl">
        <div className="flex flex-col">
          <span className="text-[10px] font-mono text-[#FFC75A] uppercase tracking-wider">
            Scene {scenes[currentScene]?.num} of 07
          </span>
          <span className="text-xs font-bold text-[#FFF2D8] truncate max-w-[180px]">
            {scenes[currentScene]?.title}
          </span>
        </div>

        {/* Small Dot Sequence */}
        <div className="flex items-center gap-1.5">
          {scenes.map((scene) => (
            <button
              key={scene.num}
              onClick={() => onSelectScene(scene.index)}
              className={`rounded-full transition-all ${
                scene.index === currentScene
                  ? 'w-3.5 h-3.5 bg-[#FFC75A] ring-2 ring-[#FFC75A]/40'
                  : scene.index < currentScene
                  ? 'w-2 h-2 bg-[#F58B24]'
                  : 'w-2 h-2 bg-[#398B78]/60'
              }`}
              aria-label={`Go to ${scene.title}`}
            />
          ))}
        </div>
      </div>
    </>
  );
};
