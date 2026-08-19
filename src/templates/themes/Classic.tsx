import React from 'react';
import { TemplateProps } from '../types';
import { Header, Hero, Story, Gallery, Timeline, Location, Gift, RSVP, Footer } from '../components';

export default function ClassicTheme({ data }: TemplateProps) {
  return (
    <div className="font-serif bg-[#fdfbf7] text-amber-950 min-h-screen">
      <div className="max-w-7xl mx-auto border-x-8 border-double border-amber-900/20 bg-white min-h-screen shadow-2xl">
        <Header data={data} className="border-b border-amber-900/10 text-amber-900" />
        <Hero 
          data={data} 
          titleClassName="text-6xl md:text-7xl font-bold text-amber-950"
          dateClassName="text-2xl italic text-amber-800/80"
          className="bg-[url('https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80')] bg-cover bg-center bg-no-repeat bg-blend-overlay bg-white/90"
        />
        <Story data={data} className="text-amber-900" />
        <Gallery data={data} className="bg-amber-50/50" />
        <Timeline data={data} />
        <Location data={data} className="bg-amber-50/50" />
        <Gift data={data} />
        <RSVP data={data} className="bg-amber-900 text-amber-50" />
        <Footer data={data} className="border-t border-amber-900/10 bg-amber-50 text-amber-900" />
      </div>
    </div>
  );
}
