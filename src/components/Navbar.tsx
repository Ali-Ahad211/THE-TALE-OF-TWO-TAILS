import React, { useState, useEffect } from 'react';
import { Menu, X, Heart, Compass } from 'lucide-react';

interface NavbarProps {
  onOpenAbout: () => void;
  onOpenSupport: () => void;
  currentSection?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAbout,
  onOpenSupport,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'The Journey', href: '#story' },
    { label: 'The Characters', href: '#characters' },
    { label: 'Our World', href: '#gallery' },
    { label: 'Interactive Map', href: '#map' },
    { label: 'Our Message', href: '#message' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#075B50]/90 backdrop-blur-md border-b border-[#398B78]/30 shadow-lg py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between gap-8">
          {/* Brand Zone */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex flex-col cursor-pointer shrink-0"
          >
            <span className="font-display text-xl md:text-2xl text-[#FFF2D8] tracking-wide transition-transform group-hover:scale-105">
              THE TALE OF TWO TAILS
            </span>
            <span className="text-[10px] md:text-xs text-[#FFC75A] font-medium tracking-widest uppercase">
              A Journey Beyond Differences
            </span>
          </a>

          {/* Center Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative text-sm font-medium text-[#FFF2D8]/90 hover:text-[#FFC75A] transition-colors py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#FFC75A] hover:after:w-full after:transition-all after:duration-250 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Zone */}
          <div className="hidden sm:flex items-center gap-4 shrink-0">
            <button
              onClick={onOpenAbout}
              className="text-xs md:text-sm font-medium text-[#FFF2D8] hover:text-[#FFC75A] transition-colors px-3 py-1.5"
            >
              About
            </button>
            <button
              onClick={onOpenSupport}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F58B24] hover:bg-[#FFC75A] text-[#192321] font-bold text-xs md:text-sm tracking-wide shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Heart className="w-4 h-4 fill-current" />
              <span>Support Us</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#FFF2D8] hover:text-[#FFC75A] transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Animated Fullscreen Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#075B50] flex flex-col justify-between p-8 pt-24 lg:hidden">
          <div className="flex flex-col gap-6">
            <span className="text-xs uppercase tracking-widest text-[#FFC75A] font-semibold">
              Story Navigation
            </span>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="font-display text-2xl text-[#FFF2D8] hover:text-[#FFC75A] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-4 border-t border-[#398B78]/40 pt-6">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAbout();
              }}
              className="text-left font-display text-xl text-[#FFF2D8]"
            >
              About the Project
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSupport();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#F58B24] text-[#192321] font-bold tracking-wide shadow-md"
            >
              <Heart className="w-5 h-5 fill-current" />
              <span>Support the Movement</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};
