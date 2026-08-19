import React from 'react';
import { Link } from 'react-router';
import { Button } from '../../components/ui/Button';
import { CheckCircle2 } from 'lucide-react';

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-primary-50 flex flex-col items-center justify-center p-4 text-center">
      <div className="max-w-md w-full bg-white rounded-3xl p-10 shadow-xl shadow-primary-500/10 border border-primary-100 flex flex-col items-center">
        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="h-10 w-10 text-emerald-600" />
        </div>
        <h1 className="text-3xl font-serif font-bold text-primary-900 mb-4">Success!</h1>
        <p className="text-slate-500 mb-8 leading-relaxed">
          Your action has been completed successfully. You can now continue using the platform.
        </p>
        <Link to="/dashboard" className="w-full">
          <Button size="lg" className="w-full">Go to Dashboard</Button>
        </Link>
      </div>
    </div>
  );
}
