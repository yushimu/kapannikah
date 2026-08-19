import React from 'react';
import { Link } from 'react-router';
import { Button } from '../../components/ui/Button';
import { AlertTriangle } from 'lucide-react';

export default function ErrorPage() {
  return (
    <div className="min-h-screen bg-primary-50 flex flex-col items-center justify-center p-4 text-center">
      <div className="max-w-md w-full bg-white rounded-3xl p-10 shadow-xl shadow-primary-500/10 border border-primary-100 flex flex-col items-center">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6">
          <AlertTriangle className="h-10 w-10 text-red-600" />
        </div>
        <h1 className="text-2xl font-serif font-bold text-primary-900 mb-4">Something went wrong</h1>
        <p className="text-slate-500 mb-8 leading-relaxed">
          We encountered an unexpected error while processing your request. Please try again later or contact support if the issue persists.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 w-full">
          <Button size="lg" variant="outline" className="w-full" onClick={() => window.location.reload()}>
            Try Again
          </Button>
          <Link to="/" className="w-full">
            <Button size="lg" className="w-full">Return Home</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
