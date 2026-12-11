import React from 'react';
import { X, Sparkles, Heart, Compass, Shield, Palette } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#192321]/90 backdrop-blur-md p-4 md:p-8 select-none"
      onClick={onClose}
    >
      <div
        className="relative max-w-2xl w-full bg-[#075B50] border border-[#398B78]/60 rounded-3xl p-6 md:p-10 shadow-2xl overflow-y-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#104F46] text-[#FFF2D8] hover:text-[#FFC75A] flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-2">
          <Palette className="w-4 h-4 text-[#FFC75A]" />
          <span className="text-xs uppercase font-mono tracking-widest text-[#FFC75A] font-bold">
            Project Genesis & Manifesto
          </span>
        </div>

        <h3 className="font-display text-3xl sm:text-4xl text-[#FFF2D8] leading-tight">
          ABOUT THE TALE OF TWO TAILS
        </h3>

        <div className="mt-6 flex flex-col gap-6 text-sm md:text-base text-[#FFF2D8]/90 leading-relaxed font-medium">
          <p>
            <strong className="text-[#FFC75A]">The Tale of Two Tails</strong> was envisioned as an
            award-winning interactive animated storybook where scrolling controls the progression of
            an emotional cinematic short film.
          </p>

          <div className="p-4 rounded-2xl bg-[#104F46] border border-[#398B78]/40 flex flex-col gap-2">
            <h4 className="text-xs uppercase font-mono text-[#FFC75A] font-bold">
              Artistic & Color Direction
            </h4>
            <p className="text-xs md:text-sm text-[#FFF2D8]/90">
              Inspired by classic mid-century animation and painterly storybook aesthetics: Deep
              Teal (#075B50), Forest Green (#104F46), Warm Orange (#F58B24), Golden Yellow (#FFC75A),
              and Sunset Red (#D94337). Oversized playful hand-drawn typography balances editorial
              dignity with warmth.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#104F46] border border-[#398B78]/40 flex flex-col gap-2">
            <h4 className="text-xs uppercase font-mono text-[#FFC75A] font-bold">
              The Philosophy of Silence
            </h4>
            <p className="text-xs md:text-sm text-[#FFF2D8]/90">
              In a digital landscape filled with abrasive noise and auto-playing audio, this website
              is intentionally 100% silent. Silence invites contemplative focus, giving space to the
              rhythm of your own breathing and the visual poetry of the landscape.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#104F46] border border-[#398B78]/40 flex flex-col gap-2">
            <h4 className="text-xs uppercase font-mono text-[#FFC75A] font-bold">
              Real-Time 3D Architecture
            </h4>
            <p className="text-xs md:text-sm text-[#FFF2D8]/90">
              Built with React Three Fiber, Three.js, GSAP ScrollTrigger, and Lenis Smooth Scroll.
              The vintage pickup truck, suspension kinematics, wheels, dynamic road, and procedural
              characters respond to your exact scroll coordinates at 60 FPS.
            </p>
          </div>

          <p className="text-xs text-[#FFF2D8]/70 italic border-t border-[#398B78]/30 pt-4">
            Created for travelers, dreamers, and all who believe that compassion extends across every
            species.
          </p>
        </div>
      </div>
    </div>
  );
};
