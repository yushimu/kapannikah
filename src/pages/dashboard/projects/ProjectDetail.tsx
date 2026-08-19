import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { ArrowLeft, Settings, Users, Image, Edit, ExternalLink, Globe, Calendar, MapPin, Heart } from 'lucide-react';
import { Button } from '../../../components/ui/Button';

export default function ProjectDetail() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [id]);

  if (loading) {
    return (
      <div className="flex-1 p-6 max-w-6xl mx-auto w-full flex flex-col gap-6 animate-pulse">
        <div className="h-6 w-24 bg-slate-200 dark:bg-slate-800 rounded mb-4"></div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-2">
          <div>
            <div className="h-8 w-64 bg-slate-200 dark:bg-slate-800 rounded mb-2"></div>
            <div className="h-4 w-48 bg-slate-200 dark:bg-slate-800 rounded"></div>
          </div>
          <div className="flex gap-2">
            <div className="h-11 w-32 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
            <div className="h-11 w-11 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="col-span-1 md:col-span-2 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/50 p-6 h-96"></div>
          <div className="col-span-1 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/50 p-6 h-96"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-6 max-w-6xl mx-auto w-full flex flex-col gap-6">
      <Link to="/dashboard/projects" className="inline-flex items-center text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors w-fit">
        <ArrowLeft className="w-4 h-4 mr-1" /> Back to Projects
      </Link>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-2">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-3xl font-serif font-bold tracking-tight text-primary-900 dark:text-primary-100">John & Jane Wedding</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/30">
              Published
            </span>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-sm flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5" /> nikahyuk.id/john-jane
          </p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Button variant="outline" className="rounded-xl flex-1 sm:flex-none">
            <ExternalLink className="w-4 h-4 mr-2" />
            Visit Site
          </Button>
          <Button className="rounded-xl flex-1 sm:flex-none">
            <Edit className="w-4 h-4 mr-2" />
            Edit Website
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="col-span-1 md:col-span-2 flex flex-col gap-6">
          <div className="rounded-3xl border border-primary-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm shadow-primary-500/5">
            <h3 className="font-serif font-bold text-lg text-primary-900 dark:text-primary-100 mb-6">Overview</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                <Users className="w-5 h-5 text-blue-500 mb-2" />
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-1">Total RSVPs</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">142</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                <Globe className="w-5 h-5 text-emerald-500 mb-2" />
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-1">Page Views</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">1.2k</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                <Heart className="w-5 h-5 text-pink-500 mb-2" />
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-1">Wishes</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">84</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                <Image className="w-5 h-5 text-purple-500 mb-2" />
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-1">Photos</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">24</p>
              </div>
            </div>
          </div>
          
          <div className="rounded-3xl border border-primary-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm shadow-primary-500/5">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-serif font-bold text-lg text-primary-900 dark:text-primary-100">Recent RSVPs</h3>
              <Link to="/dashboard/guests" className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline">View All</Link>
            </div>
            <div className="space-y-4">
              {[
                { name: 'Michael Scott', status: 'Attending', pax: 2, time: '2 hours ago' },
                { name: 'Jim Halpert', status: 'Pending', pax: 0, time: '5 hours ago' },
                { name: 'Dwight Schrute', status: 'Attending', pax: 1, time: '1 day ago' },
              ].map((guest, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <div>
                    <p className="font-medium text-slate-900 dark:text-slate-100">{guest.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{guest.time}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${guest.status === 'Attending' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'}`}>
                      {guest.status}
                    </span>
                    {guest.pax > 0 && <span className="text-xs text-slate-500 dark:text-slate-400">{guest.pax} Pax</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-1 flex flex-col gap-6">
          <div className="rounded-3xl border border-primary-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm shadow-primary-500/5">
            <h3 className="font-serif font-bold text-lg text-primary-900 dark:text-primary-100 mb-6">Event Details</h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">Wedding Day</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Saturday, Oct 24, 2026</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">08:00 AM - 15:00 PM</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">Venue</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Grand Ballroom, Hotel Indonesia Kempinski</p>
                  <a href="#" className="text-sm text-primary-600 dark:text-primary-400 hover:underline inline-block mt-1">View Map</a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="rounded-3xl border border-primary-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm shadow-primary-500/5">
            <h3 className="font-serif font-bold text-lg text-primary-900 dark:text-primary-100 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <Link to="/dashboard/builder" className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-300 transition-colors">
                <Edit className="w-5 h-5 text-slate-400" />
                <span className="font-medium text-sm">Edit Website Design</span>
              </Link>
              <Link to="/dashboard/guests" className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-300 transition-colors">
                <Users className="w-5 h-5 text-slate-400" />
                <span className="font-medium text-sm">Manage Guest List</span>
              </Link>
              <Link to="/dashboard/settings" className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-300 transition-colors">
                <Settings className="w-5 h-5 text-slate-400" />
                <span className="font-medium text-sm">Project Settings</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
