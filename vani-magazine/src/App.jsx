import React, { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import LeftRail from './components/LeftRail';
import Hero from './components/Hero';
import Facts from './components/Facts';
import About from './components/About';
import Programs from './components/Programs';
import Trustees from './components/Trustees';
import Chairman from './components/Chairman';
import CampusMap from './components/CampusMap';
import Testimonials from './components/Testimonials';
import NewsCalendar from './components/NewsCalendar';
import Gallery from './components/Gallery';
import FaqChat from './components/FaqChat';
import AdmissionLetter from './components/AdmissionLetter';
import GroupTree from './components/GroupTree';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FBFCFA] text-[#17252A]">
      <LeftRail />
      <div className="lg:pl-56">
        <main>
          <Hero />
          <Facts />
          <About />
          <Programs />
          <Trustees />
          <Chairman />
          <CampusMap />
          <Testimonials />
          <NewsCalendar />
          <Gallery />
          <FaqChat />
          <AdmissionLetter />
          <GroupTree />
        </main>
        <Footer />
      </div>
    </div>
  );
}
