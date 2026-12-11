import React from 'react';
import { Heart, Compass, ArrowUp, Github, Twitter, Instagram, Youtube } from 'lucide-react';

interface FooterProps {
  onOpenAbout: () => void;
  onOpenSupport: () => void;
  onOpenStoryReader: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenAbout,
  onOpenSupport,
  onOpenStoryReader,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#075B50] border-t border-[#398B78]/40 pt-16 pb-12 text-[#FFF2D8] select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#398B78]/30">
          {/* Brand Info (2 cols) */}
          <div className="lg:col-span-2 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="font-display text-2xl text-[#FFF2D8]">
                  THE TALE OF TWO TAILS
                </span>
              </div>
              <span className="text-xs uppercase font-mono tracking-widest text-[#FFC75A] font-semibold block mb-4">
                A Journey Beyond Differences
              </span>
              <p className="text-sm text-[#FFF2D8]/80 max-w-sm leading-relaxed font-medium">
                An interactive cinematic scrollytelling homage to companionship, animal sentience,
                and the quiet grace of walking separate paths under one shared sky.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFC75A]" />
              <span className="text-xs text-[#FFC75A] font-mono tracking-wider">
                Independent Artistic Production · Silent Experience
              </span>
            </div>
          </div>

          {/* Quick Links Column 1 */}
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase font-mono tracking-widest text-[#FFC75A] font-bold">
              The Journey
            </span>
            <a
              href="#story"
              className="text-sm text-[#FFF2D8]/80 hover:text-[#FFC75A] transition-colors"
            >
              Scenes 01 — 07
            </a>
            <a
              href="#characters"
              className="text-sm text-[#FFF2D8]/80 hover:text-[#FFC75A] transition-colors"
            >
              Barnaby & Milo
            </a>
            <a
              href="#gallery"
              className="text-sm text-[#FFF2D8]/80 hover:text-[#FFC75A] transition-colors"
            >
              World Gallery
            </a>
            <a
              href="#map"
              className="text-sm text-[#FFF2D8]/80 hover:text-[#FFC75A] transition-colors"
            >
              Interactive Map
            </a>
          </div>

          {/* Quick Links Column 2 */}
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase font-mono tracking-widest text-[#FFC75A] font-bold">
              The Mission
            </span>
            <a
              href="#message"
              className="text-sm text-[#FFF2D8]/80 hover:text-[#FFC75A] transition-colors"
            >
              Our Message
            </a>
            <button
              onClick={onOpenAbout}
              className="text-left text-sm text-[#FFF2D8]/80 hover:text-[#FFC75A] transition-colors cursor-pointer"
            >
              About the Project
            </button>
            <button
              onClick={onOpenStoryReader}
              className="text-left text-sm text-[#FFF2D8]/80 hover:text-[#FFC75A] transition-colors cursor-pointer"
            >
              Illustrated Chapter Book
            </button>
            <button
              onClick={onOpenSupport}
              className="text-left text-sm text-[#FFF2D8]/80 hover:text-[#FFC75A] transition-colors cursor-pointer"
            >
              Take the Pledge
            </button>
          </div>

          {/* Socials & Back to Top */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase font-mono tracking-widest text-[#FFC75A] font-bold block mb-3">
                Connect
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-[#104F46] hover:bg-[#398B78] flex items-center justify-center text-[#FFF2D8] hover:text-[#FFC75A] transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-[#104F46] hover:bg-[#398B78] flex items-center justify-center text-[#FFF2D8] hover:text-[#FFC75A] transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-[#104F46] hover:bg-[#398B78] flex items-center justify-center text-[#FFF2D8] hover:text-[#FFC75A] transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-[#104F46] hover:bg-[#398B78] flex items-center justify-center text-[#FFF2D8] hover:text-[#FFC75A] transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              className="mt-6 inline-flex items-center gap-2 text-xs font-mono tracking-wider text-[#FFC75A] hover:text-[#FFF2D8] transition-colors cursor-pointer self-start"
            >
              <ArrowUp className="w-4 h-4" />
              <span>RETURN TO SUMMIT</span>
            </button>
          </div>
        </div>

        {/* Bottom Copyright & Credit Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF2D8]/60 font-medium">
          <div>
            © {new Date().getFullYear()} The Tale of Two Tails. Dedicated to empathy for all beings.
          </div>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-[#F58B24] fill-current mx-0.5" />
            <span>for the love of storytelling & the open road</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
