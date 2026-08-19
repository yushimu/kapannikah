import React, { useState, useEffect } from 'react';
import { Heart, Users, Layout, Plus, ArrowRight, Clock, CheckCircle } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Link } from 'react-router';

export default function Overview() {
  const [loading, setLoading] = useState(true);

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
            <div className="h-8 w-64 bg-slate-200 dark:bg-slate-800 rounded mb-2"></div>
            <div className="h-4 w-48 bg-slate-200 dark:bg-slate-800 rounded"></div>
          </div>
          <div className="h-11 w-40 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/50 p-6 h-48 col-span-1 lg:col-span-2"></div>
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/50 p-6 h-48 col-span-1"></div>
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/50 p-6 h-48 col-span-1"></div>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 flex-1">
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/50 p-6 h-64 lg:col-span-2"></div>
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/50 p-6 h-64 col-span-1"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-6 max-w-6xl mx-auto w-full flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-serif font-bold tracking-tight text-primary-900 dark:text-primary-100">Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Here's an overview of your wedding projects.</p>
        </div>
        <Link to="/dashboard/projects">
          <Button className="rounded-xl px-6 h-11">
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Stat Cards */}
        <div className="rounded-3xl border border-primary-100 dark:border-primary-900/30 bg-white dark:bg-slate-900 p-6 shadow-sm shadow-primary-500/5 flex flex-col justify-between col-span-1 lg:col-span-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-5 dark:opacity-10">
            <Heart className="w-48 h-48 -mr-10 -mt-10" />
          </div>
          <div className="flex flex-row items-center justify-between pb-2 relative z-10">
            <span className="px-3 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-300 border border-primary-100 dark:border-primary-800/30 rounded-full text-xs font-semibold tracking-wide">Primary Project</span>
            <Heart className="h-6 w-6 text-primary-500 dark:text-primary-400 fill-primary-500/20 dark:fill-primary-400/20" />
          </div>
          <div className="mt-4 mb-8 relative z-10">
            <h2 className="text-3xl font-serif font-bold text-primary-900 dark:text-primary-100 mb-2">The Wedding of John & Jane</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Saturday, 24 October 2026</p>
          </div>
          <div className="flex items-end justify-between mt-auto relative z-10">
            <div className="flex gap-6">
              <div>
                <p className="text-3xl font-bold text-primary-700 dark:text-primary-400">84</p>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">Days left</p>
              </div>
              <div className="h-12 w-px bg-primary-100 dark:bg-primary-900/30"></div>
              <div>
                <p className="text-3xl font-bold text-primary-700 dark:text-primary-400">142</p>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">Total RSVPs</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="rounded-3xl border border-primary-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm shadow-primary-500/5 flex flex-col justify-between col-span-1">
          <div className="flex flex-row items-center justify-between pb-2">
            <div className="p-2.5 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
              <Users className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-md">+12% vs last week</span>
          </div>
          <div className="mt-4">
            <p className="text-4xl font-bold text-primary-900 dark:text-primary-100 mb-1">142</p>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Guests Confirmed</p>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full mt-6">
            <div className="bg-emerald-500 h-2 rounded-full w-[65%]"></div>
          </div>
        </div>

        <div className="rounded-3xl border border-primary-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm shadow-primary-500/5 flex flex-col justify-between col-span-1">
          <div className="flex flex-row items-center justify-between pb-2">
            <div className="p-2.5 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
              <Layout className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded-md">2 Active</span>
          </div>
          <div className="mt-4">
            <p className="text-4xl font-bold text-primary-900 dark:text-primary-100 mb-1">3</p>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Projects</p>
          </div>
          <div className="mt-6">
            <Link to="/dashboard/projects" className="text-sm font-medium text-primary-600 dark:text-primary-400 flex items-center hover:underline">
              View all projects <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 flex-1">
        <div className="rounded-3xl border border-primary-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm shadow-primary-500/5 lg:col-span-2 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-primary-900 dark:text-primary-100 font-serif font-bold text-xl">Recent Projects</h3>
            <Link to="/dashboard/projects" className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 transition-colors">View All</Link>
          </div>
          
          <div className="space-y-4">
            {[
              { name: 'John & Jane Wedding', url: 'nikahyuk.id/john-jane', status: 'Published', date: 'Oct 24, 2026' },
              { name: 'Sarah & Mike Engagement', url: 'nikahyuk.id/sarah-mike', status: 'Draft', date: 'Dec 12, 2026' },
            ].map((project, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-primary-200 dark:hover:border-primary-800/30 hover:bg-primary-50/50 dark:hover:bg-primary-900/10 transition-colors cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-xl flex items-center justify-center font-serif font-bold text-lg">
                    {project.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-primary-700 dark:group-hover:text-primary-300 transition-colors">{project.name}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{project.url}</p>
                  </div>
                </div>
                <div className="text-right flex flex-col items-end gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${project.status === 'Published' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400'}`}>
                    {project.status}
                  </span>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{project.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-primary-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm shadow-primary-500/5 col-span-1 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-primary-900 dark:text-primary-100 font-serif font-bold text-xl">Recent Activity</h3>
          </div>
          <div className="flex-1 flex flex-col gap-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 dark:before:via-slate-700 before:to-transparent">
            {[
              { action: 'New RSVP received', desc: 'Michael Scott is attending.', time: '2 hours ago', icon: CheckCircle, color: 'text-emerald-500' },
              { action: 'Project published', desc: 'John & Jane Wedding is live.', time: '1 day ago', icon: Layout, color: 'text-primary-500' },
              { action: 'New project created', desc: 'Sarah & Mike Engagement', time: '3 days ago', icon: Plus, color: 'text-blue-500' },
            ].map((activity, i) => (
              <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-slate-900 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                  <activity.icon className={`w-4 h-4 ${activity.color}`} />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
                  <div className="flex items-center justify-between space-x-2 mb-1">
                    <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">{activity.action}</div>
                    <time className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1"><Clock className="w-3 h-3"/> {activity.time}</time>
                  </div>
                  <div className="text-slate-500 dark:text-slate-400 text-sm">
                    {activity.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
