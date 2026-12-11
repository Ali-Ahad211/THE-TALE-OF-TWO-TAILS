import React, { useEffect, useState, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { JourneyStory } from './sections/JourneyStory';
import { Characters } from './sections/Characters';
import { WorldGallery } from './sections/WorldGallery';
import { StoryMap } from './sections/StoryMap';
import { OurMessage } from './sections/OurMessage';
import { FinalCTA } from './sections/FinalCTA';
import { Footer } from './components/Footer';

import { SupportModal } from './components/SupportModal';
import { StoryReaderModal } from './components/StoryReaderModal';
import { AboutModal } from './components/AboutModal';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [showSupport, setShowSupport] = useState(false);
  const [showReader, setShowReader] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const handleTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(handleTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(handleTicker);
    };
  }, []);

  const handleStartScroll = () => {
    const storyEl = document.getElementById('story');
    if (storyEl) {
      const targetY = storyEl.offsetTop + window.innerHeight * 0.2;
      window.scrollTo({
        top: targetY,
        behavior: 'smooth',
      });
    }
  };

  const handleExploreMessage = () => {
    const msgEl = document.getElementById('message');
    if (msgEl) {
      msgEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#075B50] text-[#FFF2D8] flex flex-col font-sans selection:bg-[#F58B24] selection:text-[#192321]">
      {/* Top Navbar */}
      <Navbar
        onOpenAbout={() => setShowAbout(true)}
        onOpenSupport={() => setShowSupport(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full relative">
        {/* Hero Section (Absolute overlay above initial Story Canvas) */}
        <div className="absolute top-0 left-0 right-0 z-30">
          <Hero onStartScroll={handleStartScroll} />
        </div>

        {/* The Heart of the Experience: 3D Pinned Scrollytelling Scene */}
        <JourneyStory
          onExploreMessage={handleExploreMessage}
        />

        {/* Character Introduction Section */}
        <Characters />

        {/* Illustrated World Gallery */}
        <WorldGallery />

        {/* Interactive Story Map */}
        <StoryMap />

        {/* Our Message: Beyond Differences */}
        <OurMessage />

        {/* Final CTA Section */}
        <FinalCTA
          onOpenStoryReader={() => setShowReader(true)}
          onOpenSupport={() => setShowSupport(true)}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenAbout={() => setShowAbout(true)}
        onOpenSupport={() => setShowSupport(true)}
        onOpenStoryReader={() => setShowReader(true)}
      />

      {/* Interactive Modals */}
      <SupportModal
        isOpen={showSupport}
        onClose={() => setShowSupport(false)}
      />

      <StoryReaderModal
        isOpen={showReader}
        onClose={() => setShowReader(false)}
      />

      <AboutModal
        isOpen={showAbout}
        onClose={() => setShowAbout(false)}
      />
    </div>
  );
}

export default App;
