import React, { useState, useEffect } from 'react';
import { Plus, Search, MoreVertical, Layout, Globe, Lock, ArrowRight } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Link, useNavigate } from 'react-router';

export default function ProjectList() {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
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
          <div className="h-11 w-40 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 mb-2">
          <div className="h-11 flex-1 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
          <div className="h-11 w-32 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/50 p-6 h-64"></div>
          ))}
        </div>
      </div>
    );
  }

  const projects = [
    { id: '1', name: 'John & Jane Wedding', url: 'nikahyuk.id/john-jane', status: 'Published', date: 'Oct 24, 2026', views: 1240, rsvps: 142 },
    { id: '2', name: 'Sarah & Mike Engagement', url: 'nikahyuk.id/sarah-mike', status: 'Draft', date: 'Dec 12, 2026', views: 0, rsvps: 0 },
    { id: '3', name: 'Budi & Ayu', url: 'nikahyuk.id/budi-ayu', status: 'Published', date: 'Jan 15, 2027', views: 850, rsvps: 95 },
  ];

  return (
    <div className="flex-1 p-6 max-w-6xl mx-auto w-full flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-serif font-bold tracking-tight text-primary-900 dark:text-primary-100">Projects</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage your wedding website projects.</p>
        </div>
        <Button className="rounded-xl px-6 h-11" onClick={() => navigate('/dashboard/templates')}>
          <Plus className="mr-2 h-4 w-4" />
          New Project
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
          <Input 
            type="search" 
            placeholder="Search projects..." 
            className="pl-10 h-11 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
          />
        </div>
        <select className="h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500">
          <option>All Status</option>
          <option>Published</option>
          <option>Draft</option>
        </select>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div key={project.id} className="rounded-3xl border border-primary-100 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm shadow-primary-500/5 group flex flex-col">
            <div className="h-32 bg-primary-50 dark:bg-primary-900/20 p-6 relative flex items-center justify-center">
              <Layout className="h-12 w-12 text-primary-200 dark:text-primary-800/50 absolute" />
              <div className="relative z-10 flex w-full justify-between items-start">
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 backdrop-blur-md ${project.status === 'Published' ? 'bg-emerald-100/80 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400' : 'bg-slate-200/80 text-slate-700 dark:bg-slate-800/80 dark:text-slate-400'}`}>
                  {project.status === 'Published' ? <Globe className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                  {project.status}
                </span>
                <button className="p-2 bg-white/50 dark:bg-slate-900/50 hover:bg-white dark:hover:bg-slate-800 rounded-full text-slate-600 dark:text-slate-400 transition-colors backdrop-blur-md">
                  <MoreVertical className="h-4 w-4" />
                </button>
              </div>
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="font-serif font-bold text-xl text-primary-900 dark:text-primary-100 mb-1 line-clamp-1">{project.name}</h3>
              <p className="text-primary-600 dark:text-primary-400 text-sm font-medium mb-4">{project.url}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl">
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-1 uppercase tracking-wider">Views</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-slate-100">{project.views.toLocaleString()}</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl">
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-1 uppercase tracking-wider">RSVPs</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-slate-100">{project.rsvps}</p>
                </div>
              </div>
              
              <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-500 dark:text-slate-400">Created {project.date}</span>
                <Link to={`/dashboard/projects/${project.id}`} className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 flex items-center transition-colors">
                  Manage <ArrowRight className="ml-1 w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
