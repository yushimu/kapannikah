import React from 'react';
import { TemplateProps } from '../types';
import { Header, Hero, Story, Gallery, Timeline, Location, Gift, RSVP, Footer } from '../components';

export default function MinimalistTheme({ data }: TemplateProps) {
  return (
    <div className="font-sans bg-white text-slate-900 min-h-screen">
      <Header data={data} />
      <Hero 
        data={data} 
        titleClassName="text-5xl md:text-7xl font-light tracking-tight"
        dateClassName="text-lg text-slate-500 font-medium"
      />
      <Story data={data} className="border-t border-slate-100" />
      <Gallery data={data} className="bg-slate-50" />
      <Timeline data={data} className="border-t border-slate-100" />
      <Location data={data} className="bg-slate-50" />
      <Gift data={data} className="border-t border-slate-100" />
      <RSVP data={data} className="bg-slate-900 text-white" />
      <Footer data={data} />
    </div>
  );
}
