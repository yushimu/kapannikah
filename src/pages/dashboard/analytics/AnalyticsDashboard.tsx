import React, { useState, useEffect } from 'react';
import { BarChart as BarChartIcon, TrendingUp, Users, Eye, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

export default function AnalyticsDashboard() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/50 p-6 h-32"></div>
          ))}
        </div>
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/50 p-6 h-96 w-full mt-4"></div>
      </div>
    );
  }

  const data = [
    { name: 'Mon', views: 400, visitors: 240 },
    { name: 'Tue', views: 300, visitors: 139 },
    { name: 'Wed', views: 200, visitors: 980 },
    { name: 'Thu', views: 278, visitors: 390 },
    { name: 'Fri', views: 189, visitors: 480 },
    { name: 'Sat', views: 239, visitors: 380 },
    { name: 'Sun', views: 349, visitors: 430 },
  ];

  return (
    <div className="flex-1 p-6 max-w-6xl mx-auto w-full flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-serif font-bold tracking-tight text-primary-900 dark:text-primary-100">Analytics</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Track the performance of your wedding websites.</p>
        </div>
        <select className="h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500">
          <option>Last 7 Days</option>
          <option>Last 30 Days</option>
          <option>All Time</option>
        </select>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Page Views', value: '12,450', trend: '+14.5%', isUp: true, icon: Eye, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
          { label: 'Unique Visitors', value: '4,231', trend: '+5.2%', isUp: true, icon: Users, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
          { label: 'Total RSVPs', value: '142', trend: '+12%', isUp: true, icon: TrendingUp, color: 'text-primary-500', bg: 'bg-primary-50 dark:bg-primary-900/20' },
          { label: 'Bounce Rate', value: '42.3%', trend: '-2.1%', isUp: false, icon: BarChartIcon, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20' },
        ].map((stat, i) => (
          <div key={i} className="rounded-3xl border border-primary-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm shadow-primary-500/5 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.bg}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className={`flex items-center gap-1 text-sm font-semibold ${stat.isUp ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                {stat.trend}
                {stat.isUp ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{stat.label}</p>
              <h3 className="text-3xl font-bold text-primary-900 dark:text-primary-100">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-primary-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm shadow-primary-500/5 mt-4">
        <h3 className="text-lg font-serif font-bold text-primary-900 dark:text-primary-100 mb-6">Traffic Overview</h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#e11d48" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#e11d48" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dx={-10} />
              <Tooltip 
                contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
                itemStyle={{ fontWeight: 600 }}
              />
              <Area type="monotone" dataKey="views" name="Page Views" stroke="#e11d48" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
              <Area type="monotone" dataKey="visitors" name="Unique Visitors" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorVisitors)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
