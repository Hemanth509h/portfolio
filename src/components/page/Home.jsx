import { useState, useEffect } from 'react';
import { Navbar } from '../section/navbar';
import { HeroSection } from '../section/Hero';
import { Aboutme } from '../section/Aboutme';
import { Skills } from '../section/skills';
import { Projects } from '../section/Projects';
import { Experience } from '../section/Experience';
import { Education } from '../section/Education';
import { ContactSection } from '../section/contact';
import { ScrollStage } from '../ScrollStage';
import { ScrollMarquee } from '../ScrollMarquee';
import { Footer } from '../section/Footer';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useCardSpotlight } from '../../useCardSpotlight';
import './css/Home.css';

function Home() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  useCardSpotlight();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
    });
  };

  return (
    <div className="home">
      <Navbar />
      <main>
        <HeroSection />
        <ScrollMarquee />
        <ScrollStage><Aboutme /></ScrollStage>
        <ScrollStage><Skills /></ScrollStage>
        <ScrollStage><Projects /></ScrollStage>
        <ScrollStage><Experience /></ScrollStage>
        <ScrollStage><Education /></ScrollStage>
        <ContactSection />
      </main>
      <Footer />

      <AnimatePresence>
        {showScrollTop && (
          <Motion.button
            type="button"
            aria-label="Scroll to top"
            onClick={scrollToTop}
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="scroll-to-top"
          >
            <ArrowUp size={22} style={{ strokeWidth: 2.5 }} />
          </Motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Home;