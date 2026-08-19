import React from 'react';
import { TemplateProps } from '../types';
import { Header, Hero, Story, Gallery, Timeline, Location, Gift, RSVP, Footer } from '../components';

export default function ModernTheme({ data }: TemplateProps) {
  return (
    <div className="font-sans bg-blue-600 text-white min-h-screen selection:bg-white selection:text-blue-600">
      <Header data={data} className="font-black" />
      <Hero 
        data={data} 
        titleClassName="text-7xl md:text-9xl font-black tracking-tighter leading-none"
        dateClassName="text-2xl font-bold bg-white text-blue-600 px-6 py-3 mt-8 transform -rotate-2 inline-block"
      />
      <Story data={data} className="bg-blue-700" />
      <Gallery data={data} className="bg-blue-800" />
      <Timeline data={data} className="bg-blue-900" />
      <Location data={data} className="bg-white text-blue-900" />
      <Gift data={data} className="bg-slate-100 text-blue-900" />
      <RSVP data={data} className="bg-yellow-400 text-blue-900" />
      <Footer data={data} className="bg-blue-950" />
    </div>
  );
}
