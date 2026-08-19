import React from 'react';
import { WeddingData } from '../types';

export interface SectionProps {
  data: WeddingData;
  className?: string;
}

export function SEO({ data }: { data: WeddingData }) {
  if (!data.content) return null;
  const { seoTitle, seoDescription } = data.content;
  const image = data.couple.bridePhotoUrl || data.couple.groomPhotoUrl || '';
  
  // Create schema.org JSON-LD
  const schema = {
    "@context": "https://schema.org",
    "@type": "Event",
    "name": seoTitle,
    "description": seoDescription,
    "startDate": data.event.weddingDate,
    "location": {
      "@type": "Place",
      "name": data.event.venueName,
      "address": data.event.venueAddress
    },
    "image": image,
    "about": {
      "@type": "Thing",
      "name": `${data.couple.brideName} and ${data.couple.groomName} Wedding`
    }
  };

  return (
    <>
      <title>{seoTitle}</title>
      <meta name="description" content={seoDescription} />
      <meta property="og:title" content={seoTitle} />
      <meta property="og:description" content={seoDescription} />
      <meta property="og:type" content="website" />
      {image && <meta property="og:image" content={image} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}

export function Header({ data, className }: SectionProps) {
  return (
    <header className={`py-6 px-8 flex justify-between items-center ${className}`}>
      <div className="font-bold text-xl">
        {data.couple.brideName[0]} & {data.couple.groomName[0]}
      </div>
      <nav className="hidden md:flex gap-6 text-sm uppercase tracking-wider">
        <a href="#story">Story</a>
        <a href="#gallery">Gallery</a>
        <a href="#event">Event</a>
        {data.features.enableGift && <a href="#gift">Gift</a>}
        {data.features.enableRSVP && <a href="#rsvp">RSVP</a>}
      </nav>
    </header>
  );
}

export function Hero({ data, className, titleClassName, dateClassName }: SectionProps & { titleClassName?: string, dateClassName?: string }) {
  const content = data.content;
  return (
    <section className={`min-h-screen flex flex-col items-center justify-center text-center p-8 ${className}`}>
      {content?.heroSubtitle && <p className="mb-4 uppercase tracking-widest text-sm opacity-80">{content.heroSubtitle}</p>}
      <h1 className={`mb-4 ${titleClassName}`}>
        {content?.heroTitle || `${data.couple.brideName} & ${data.couple.groomName}`}
      </h1>
      <p className={`mt-4 ${dateClassName}`}>{data.event.weddingDate}</p>
    </section>
  );
}

export function Story({ data, className }: SectionProps) {
  if (!data.features.enableStory) return null;
  const content = data.content;
  return (
    <section id="story" className={`py-20 px-8 max-w-4xl mx-auto text-center ${className}`}>
      <h2 className="text-3xl mb-8">{content?.storyTitle || 'Our Story'}</h2>
      {content?.quotes && <p className="italic text-lg mb-8 opacity-70">"{content.quotes}"</p>}
      <p className="leading-relaxed opacity-80 whitespace-pre-wrap">
        {content?.storyText || 'Placeholder for love story content. This section will contain the timeline of their relationship, from the first meeting to the proposal.'}
      </p>
    </section>
  );
}

export function Gallery({ data, className }: SectionProps) {
  if (!data.media.galleryUrls || data.media.galleryUrls.length === 0) return null;
  const content = data.content;
  return (
    <section id="gallery" className={`py-20 px-8 max-w-6xl mx-auto ${className}`}>
      <h2 className="text-3xl mb-4 text-center">Gallery</h2>
      {content?.galleryCaption && <p className="text-center opacity-70 mb-12 max-w-2xl mx-auto">{content.galleryCaption}</p>}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {data.media.galleryUrls.map((url, i) => (
          <div key={i} className="aspect-square bg-slate-200 rounded-xl overflow-hidden">
            <img src={url} alt={`Gallery ${i}`} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
        ))}
      </div>
    </section>
  );
}

export function Timeline({ data, className }: SectionProps) {
  const content = data.content;
  return (
    <section id="timeline" className={`py-20 px-8 max-w-4xl mx-auto ${className}`}>
      <h2 className="text-3xl mb-4 text-center">Event Timeline</h2>
      {content?.scheduleDescription && <p className="text-center opacity-70 mb-12 max-w-2xl mx-auto">{content.scheduleDescription}</p>}
      <div className="flex flex-col gap-8 items-center">
         <div className="text-center p-6 border rounded-2xl w-full max-w-md bg-white/5">
           <h3 className="text-xl font-bold mb-2">The Wedding</h3>
           <p className="opacity-80 font-medium mb-1">{data.event.timeStart} {data.event.timeEnd ? `- ${data.event.timeEnd}` : ''} {data.event.timezone}</p>
         </div>
      </div>
    </section>
  );
}

export function Location({ data, className }: SectionProps) {
  return (
    <section id="event" className={`py-20 px-8 max-w-4xl mx-auto text-center ${className}`}>
      <h2 className="text-3xl mb-8">Location</h2>
      <h3 className="text-2xl font-bold mb-2">{data.event.venueName}</h3>
      <p className="opacity-80 mb-8 max-w-lg mx-auto">{data.event.venueAddress}</p>
      {data.event.googleMapsUrl && (
        <a href={data.event.googleMapsUrl} target="_blank" rel="noreferrer" className="inline-block px-8 py-3 bg-slate-900 text-white rounded-full">
          Open in Maps
        </a>
      )}
    </section>
  );
}

export function Gift({ data, className }: SectionProps) {
  if (!data.features.enableGift) return null;
  return (
    <section id="gift" className={`py-20 px-8 max-w-3xl mx-auto text-center ${className}`}>
      <h2 className="text-3xl mb-8">Wedding Gift</h2>
      <p className="opacity-80 mb-8">Your blessing is the most meaningful gift to us. However, if you'd like to give a gift, you may use the options below.</p>
      <div className="p-8 border rounded-2xl bg-white/5 inline-block">
         <p className="font-bold text-lg mb-2">Bank Transfer</p>
         <p className="opacity-80">Account details will appear here.</p>
      </div>
    </section>
  );
}

export function RSVP({ data, className }: SectionProps) {
  if (!data.features.enableRSVP) return null;
  return (
    <section id="rsvp" className={`py-20 px-8 max-w-3xl mx-auto text-center ${className}`}>
      <h2 className="text-3xl mb-8">RSVP</h2>
      <p className="opacity-80 mb-8">Please confirm your attendance.</p>
      <form className="flex flex-col gap-4 max-w-md mx-auto text-left">
        <input type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-xl border bg-white/50 text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500" />
        <select className="w-full px-4 py-3 rounded-xl border bg-white/50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500">
          <option>Will Attend</option>
          <option>Cannot Attend</option>
        </select>
        <button type="button" className="w-full px-4 py-3 rounded-xl bg-slate-900 text-white mt-4 font-bold hover:bg-slate-800 transition-colors">
          Send Confirmation
        </button>
      </form>
    </section>
  );
}

export function Footer({ data, className }: SectionProps) {
  const content = data.content;
  return (
    <footer className={`py-12 px-8 text-center ${className}`}>
      {content?.closingMessage && <p className="italic mb-6 text-lg opacity-80">"{content.closingMessage}"</p>}
      <p className="opacity-60">&copy; {new Date(data.event.weddingDate).getFullYear() || new Date().getFullYear()} {data.couple.brideName} & {data.couple.groomName}. All rights reserved.</p>
    </footer>
  );
}
