import React from 'react';
import { TemplateProps } from '../types';
import { Header, Hero, Story, Gallery, Timeline, Location, Gift, RSVP, Footer } from '../components';

export default function IslamicTheme({ data }: TemplateProps) {
  return (
    <div className="font-serif bg-emerald-50 text-emerald-950 min-h-screen">
      <Header data={data} className="bg-emerald-900 text-emerald-50" />
      <div className="text-center py-12 text-2xl font-arabic text-emerald-800">
        بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
      </div>
      <Hero 
        data={data} 
        titleClassName="text-5xl md:text-7xl font-bold"
        dateClassName="text-xl text-emerald-700"
        className="min-h-[70vh]"
      />
      <Story data={data} />
      <Gallery data={data} className="bg-white/50" />
      <Timeline data={data} />
      <Location data={data} className="bg-white/50" />
      <Gift data={data} />
      <RSVP data={data} className="bg-emerald-900 text-emerald-50" />
      <Footer data={data} />
    </div>
  );
}
