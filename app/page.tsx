'use client';

import dynamic from 'next/dynamic';
import Navigation from '@/components/navigation';
import Hero from '@/components/hero';
import BrandsMarquee from '@/components/brands-marquee';
import About from '@/components/about';
import Services from '@/components/services';
import Projects from '@/components/projects';
import Process from '@/components/process';
import ProjectManagement from '@/components/project-management';
import WhyChooseUs from '@/components/why-choose-us';
import Team from '@/components/team';
import Testimonials from '@/components/testimonials';
import CTA from '@/components/cta';
import Footer from '@/components/footer';

const Cursor = dynamic(() => import('@/components/cursor'), { ssr: false });
const ScrollProgress = dynamic(() => import('@/components/scroll-progress'), { ssr: false });

export default function Home() {
  return (
    <main className="bg-white min-h-screen">
      <Cursor />
      <ScrollProgress />
      <Navigation />
      <Hero />
      <BrandsMarquee />
      <About />
      <Services />
      <Projects />
      <Process />
      <ProjectManagement />
      <WhyChooseUs />
      <Team />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
