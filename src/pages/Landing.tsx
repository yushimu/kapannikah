import React from 'react';
import { Link } from 'react-router';
import { Sparkles, Layout, Globe, Users } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Navbar } from '../components/layout/Navbar';

export default function Landing() {
  const navbarActions = (
    <>
      <Link to="/login">
        <Button variant="ghost" className="hidden sm:inline-flex text-slate-600 hover:text-primary-700">Log in</Button>
      </Link>
      <Link to="/dashboard">
        <Button>Get Started</Button>
      </Link>
    </>
  );

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans transition-colors duration-200">
      <Navbar 
        links={[
          { label: 'Features', href: '#features' },
          { label: 'Pricing', href: '#pricing' },
          { label: 'Templates', href: '#templates' }
        ]}
        actions={navbarActions}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-24 md:py-32 flex flex-col items-center text-center relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-blue-pink rounded-full blur-3xl opacity-20 -z-10"></div>
          
          <div className="inline-flex items-center rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-sm font-semibold text-primary-700 mb-8 tracking-wide shadow-sm shadow-primary-500/10">
            <Sparkles className="mr-2 h-4 w-4 text-secondary-500" />
            The modern way to plan your wedding
          </div>

          <h1 className="text-4xl md:text-7xl font-serif font-bold tracking-tight max-w-4xl mb-6 text-slate-900 leading-tight">
            Create Your Dream <span className="text-gradient-blue-pink">Wedding Invitation</span> in Minutes
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mb-10 font-serif italic">
            Design elegant digital invitations, manage your guest list, and track RSVPs all in one beautiful, easy-to-use platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/dashboard">
              <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-base bg-gradient-blue-pink border-0 text-white shadow-lg shadow-primary-500/30 hover:opacity-90">Start Creating for Free</Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-base hover:bg-secondary-50 hover:text-secondary-700 hover:border-secondary-200">View Templates</Button>
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="bg-primary-50 py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-serif font-bold tracking-tight mb-4 text-primary-900">Everything You Need for Your Special Day</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">Streamline your wedding planning with our comprehensive suite of tools designed for the modern couple.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-white border border-primary-100 shadow-sm hover:shadow-md transition-shadow group">
                <div className="h-14 w-14 rounded-2xl bg-primary-100 flex items-center justify-center mb-6 text-primary-700 group-hover:scale-110 transition-transform">
                  <Layout className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-serif font-bold mb-3 text-primary-900">Beautiful Templates</h3>
                <p className="text-slate-500 leading-relaxed">Choose from dozens of professionally designed templates that match your elegant wedding theme.</p>
              </div>
              
              <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-white border border-primary-100 shadow-sm hover:shadow-md transition-shadow group">
                <div className="h-14 w-14 rounded-2xl bg-primary-100 flex items-center justify-center mb-6 text-primary-700 group-hover:scale-110 transition-transform">
                  <Globe className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-serif font-bold mb-3 text-primary-900">Custom Domains</h3>
                <p className="text-slate-500 leading-relaxed">Make it truly yours with a custom domain name for your wedding website.</p>
              </div>
              
              <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-white border border-primary-100 shadow-sm hover:shadow-md transition-shadow group">
                <div className="h-14 w-14 rounded-2xl bg-primary-100 flex items-center justify-center mb-6 text-primary-700 group-hover:scale-110 transition-transform">
                  <Users className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-serif font-bold mb-3 text-primary-900">RSVP Management</h3>
                <p className="text-slate-500 leading-relaxed">Track attendances, meal preferences, and plus-ones effortlessly from your dashboard.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-primary-100 bg-white py-12">
        <div className="container mx-auto px-4 text-center text-slate-500 text-sm">
          <div className="flex justify-center items-center gap-2 mb-4">
            <span className="font-serif font-bold text-lg text-primary-900">Nikah Yuk</span>
          </div>
          <p>© {new Date().getFullYear()} Nikah Yuk SaaS Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
