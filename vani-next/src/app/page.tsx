'use client';

import React, { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import KolamLine from '@/components/KolamLine';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Facts from '@/components/Facts';
import About from '@/components/About';
import Programs from '@/components/Programs';
import FounderTrustees from '@/components/FounderTrustees';
import ChairmanMessage from '@/components/ChairmanMessage';
import CampusLife from '@/components/CampusLife';
import Testimonials from '@/components/Testimonials';
import EventsCalendar from '@/components/EventsCalendar';
import Gallery from '@/components/Gallery';
import FaqChat from '@/components/FaqChat';
import AdmissionLetter from '@/components/AdmissionLetter';
import GroupTree from '@/components/GroupTree';
import Footer from '@/components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FBFCFA] text-[#17252A]">
      <KolamLine />
      <Header />
      <main>
        <Hero />
        <Facts />
        <About />
        <Programs />
        <FounderTrustees />
        <ChairmanMessage />
        <CampusLife />
        <Testimonials />
        <EventsCalendar />
        <Gallery />
        <FaqChat />
        <AdmissionLetter />
        <GroupTree />
      </main>
      <Footer />
    </div>
  );
}
