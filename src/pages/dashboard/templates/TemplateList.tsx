import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Search, Filter, Eye, Plus } from 'lucide-react';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';

export default function TemplateList() {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex-1 p-6 max-w-6xl mx-auto w-full flex flex-col gap-6 animate-pulse">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-2">
          <div>
            <div className="h-8 w-48 bg-slate-200 dark:bg-slate-800 rounded mb-2"></div>
            <div className="h-4 w-64 bg-slate-200 dark:bg-slate-800 rounded"></div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 mb-2">
          <div className="h-11 flex-1 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
          <div className="h-11 w-32 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/50 p-6 h-80"></div>
          ))}
        </div>
      </div>
    );
  }

  const templates = [
    { id: '1', name: 'Modern Elegance', desc: 'Clean, minimalist, focus on typography.', category: 'Minimalist', isPremium: false },
    { id: '2', name: 'Classic Romance', desc: 'Floral accents, traditional layout.', category: 'Classic', isPremium: true },
    { id: '3', name: 'Rustic Charm', desc: 'Wood textures, earthy tones.', category: 'Rustic', isPremium: false },
    { id: '4', name: 'Boho Chic', desc: 'Free-spirited, warm colors.', category: 'Bohemian', isPremium: false },
    { id: '5', name: 'Royal Heritage', desc: 'Luxurious, gold accents.', category: 'Luxury', isPremium: true },
    { id: '6', name: 'Tropical Paradise', desc: 'Vibrant, beachy vibes.', category: 'Tropical', isPremium: false },
  ];

  return (
    <div className="flex-1 p-6 max-w-6xl mx-auto w-full flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-serif font-bold tracking-tight text-primary-900 dark:text-primary-100">Templates</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Choose a stunning starting point for your wedding website.</p>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4 mb-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
          <Input 
            type="search" 
            placeholder="Search templates..." 
            className="pl-10 h-11 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
          />
        </div>
        <button className="h-11 px-4 flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
          <Filter className="w-4 h-4" />
          Filter
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {templates.map(template => (
          <div key={template.id} className="rounded-3xl border border-primary-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col group hover:shadow-md transition-shadow">
            <div className="h-56 bg-primary-50 dark:bg-primary-900/20 rounded-2xl mb-4 relative overflow-hidden group-hover:bg-primary-100 dark:group-hover:bg-primary-900/40 transition-colors">
              <div className="absolute top-3 left-3 flex gap-2">
                <span className="px-2.5 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur text-xs font-semibold rounded-full text-slate-700 dark:text-slate-300 shadow-sm border border-slate-100 dark:border-slate-800">
                  {template.category}
                </span>
                {template.isPremium && (
                  <span className="px-2.5 py-1 bg-amber-100/90 dark:bg-amber-900/50 backdrop-blur text-xs font-semibold rounded-full text-amber-700 dark:text-amber-400 shadow-sm border border-amber-200 dark:border-amber-800/30">
                    Premium
                  </span>
                )}
              </div>
              
              <div className="absolute inset-0 bg-primary-900/60 dark:bg-slate-950/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-sm">
                <Button variant="outline" className="rounded-xl bg-white/10 border-white/20 text-white hover:bg-white/20 hover:border-white/30" onClick={() => navigate('/dashboard/builder')}>
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Button className="rounded-xl shadow-lg" onClick={() => navigate('/dashboard/builder')}>
                  <Plus className="w-4 h-4 mr-2" />
                  Use Template
                </Button>
              </div>
            </div>
            
            <div className="px-2 pb-2">
              <h3 className="font-serif font-bold text-lg text-primary-900 dark:text-primary-100 mb-1">{template.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2">{template.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
