'use client';

import { useEffect } from 'react';
import SmoothScroll from '@/components/SmoothScroll';
import Preloader from '@/components/Preloader';
import Cursor from '@/components/Cursor';
import Atmosphere from '@/components/Atmosphere';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

import Hero from '@/components/hero/Hero';
import About from '@/components/sections/About';
import Marquee from '@/components/sections/Marquee';
import Services from '@/components/sections/Services';
import Work from '@/components/sections/Work';
import Industries from '@/components/sections/Industries';
import Stats from '@/components/sections/Stats';
import Process from '@/components/sections/Process';
import Testimonials from '@/components/sections/Testimonials';
import Pricing from '@/components/sections/Pricing';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';

export default function Home() {
  useEffect(() => {
    // Flag once mounted so pre-reveal opacity guards release.
    document.documentElement.classList.add('reveal-ready');
  }, []);

  return (
    <SmoothScroll>
      <Preloader />
      <Cursor />
      <Atmosphere />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Marquee />
        <Services />
        <Work />
        <Industries />
        <Stats />
        <Process />
        <Testimonials />
        <Pricing />
        <Faq />
        <Contact />
      </main>

      <Footer />
    </SmoothScroll>
  );
}
