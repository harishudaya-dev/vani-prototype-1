import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import Header from './components/Header';
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import StudentLife from './components/StudentLife';
import Programs from './components/Programs';
import SilverJubilee from './components/SilverJubilee';
import Visionaries from './components/Visionaries';
import CampusLife from './components/CampusLife';
import Testimonials from './components/Testimonials';
import Happenings from './components/Happenings';
import Gallery from './components/Gallery';
import FaqAdmissions from './components/FaqAdmissions';
import GroupSchools from './components/GroupSchools';
import FindCampus from './components/FindCampus';
import Footer from './components/Footer';
import BottomAdmissionsBar from './components/BottomAdmissionsBar';
import FloatingSideActions from './components/FloatingSideActions';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let lenis = null;
    if (!prefersReducedMotion) {
      lenis = new Lenis({
        duration: 1.1,
        smoothWheel: true,
      });

      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      // Hero staggered entrance
      gsap.from('.hero-stagger', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Section headings reveal
      gsap.utils.toArray('.reveal-heading').forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Smooth section entrance for every main section
      gsap.utils.toArray('main > section').forEach((sec, idx) => {
        if (idx === 0) return; // Hero already has its own stagger
        gsap.from(sec, {
          y: 22,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: sec,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // Image reveal with subtle clip-path
      gsap.utils.toArray('.reveal-image').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0 0 12% 0)', opacity: 0.6 },
          {
            clipPath: 'inset(0 0 0% 0)',
            opacity: 1,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });

      // Staggered card grids
      gsap.utils.toArray('.stagger-grid').forEach((grid) => {
        const cards = grid.querySelectorAll('.stagger-card');
        if (!cards.length) return;
        gsap.from(cards, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: grid,
            start: 'top 84%',
            once: true,
          },
        });
      });

      // Statistics count-up
      gsap.utils.toArray('.stat-number').forEach((el) => {
        const target = parseInt(el.getAttribute('data-target') || '0', 10);
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = Math.round(counter.val).toString();
          },
        });
      });
    }, rootRef);

    return () => {
      ctx.revert();
      if (lenis) {
        lenis.destroy();
      }
    };
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <Hero />
        <Highlights />
        <StudentLife />
        <Programs />
        <SilverJubilee />
        <Visionaries />
        <CampusLife />
        <Testimonials />
        <Happenings />
        <Gallery />
        <GroupSchools />
        <FaqAdmissions />
        <FindCampus />
      </main>
      <Footer />
      <BottomAdmissionsBar />
      <FloatingSideActions />
    </div>
  );
}
