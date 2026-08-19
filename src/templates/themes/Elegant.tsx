import React from 'react';
import { TemplateProps } from '../types';
import { Header, Hero, Story, Gallery, Timeline, Location, Gift, RSVP, Footer } from '../components';

export default function ElegantTheme({ data }: TemplateProps) {
  return (
    <div className="font-serif bg-slate-50 text-slate-900 min-h-screen">
      <Header data={data} className="uppercase tracking-widest text-xs" />
      <Hero 
        data={data} 
        titleClassName="text-5xl md:text-6xl tracking-widest uppercase font-light"
        dateClassName="text-sm tracking-[0.3em] uppercase text-slate-500"
      />
      <Story data={data} />
      <Gallery data={data} />
      <Timeline data={data} />
      <Location data={data} />
      <Gift data={data} />
      <RSVP data={data} className="bg-slate-100" />
      <Footer data={data} />
    </div>
  );
}
