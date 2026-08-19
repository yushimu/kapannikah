import React from 'react';
import { TemplateProps } from '../types';
import { Header, Hero, Story, Gallery, Timeline, Location, Gift, RSVP, Footer } from '../components';

export default function LuxuryTheme({ data }: TemplateProps) {
  return (
    <div className="font-serif bg-zinc-950 text-amber-200 min-h-screen selection:bg-amber-500/30">
      <Header data={data} className="border-b border-amber-500/20 text-amber-500" />
      <Hero 
        data={data} 
        titleClassName="text-6xl md:text-8xl font-light text-amber-500"
        dateClassName="text-lg tracking-[0.2em] uppercase text-amber-200/60"
        className="border-b border-amber-500/20"
      />
      <Story data={data} className="border-b border-amber-500/20" />
      <Gallery data={data} className="border-b border-amber-500/20" />
      <Timeline data={data} className="border-b border-amber-500/20" />
      <Location data={data} className="border-b border-amber-500/20" />
      <Gift data={data} className="border-b border-amber-500/20" />
      <RSVP data={data} className="border-b border-amber-500/20 bg-zinc-900" />
      <Footer data={data} />
    </div>
  );
}
