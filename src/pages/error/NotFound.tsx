import React from 'react';
import { Link } from 'react-router';
import { Button } from '../../components/ui/Button';
import { HeartCrack } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-primary-50 flex flex-col items-center justify-center p-4 text-center">
      <div className="max-w-md w-full bg-white rounded-3xl p-10 shadow-xl shadow-primary-500/10 border border-primary-100 flex flex-col items-center">
        <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mb-6">
          <HeartCrack className="h-10 w-10 text-primary-600" />
        </div>
        <h1 className="text-6xl font-serif font-bold text-primary-900 mb-4">404</h1>
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Page Not Found</h2>
        <p className="text-slate-500 mb-8 leading-relaxed">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link to="/">
          <Button size="lg" className="w-full">Return Home</Button>
        </Link>
      </div>
    </div>
  );
}
