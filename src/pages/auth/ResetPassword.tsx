import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Heart } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { Alert } from '../../components/ui/Alert';

export default function ResetPassword() {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    supabase?.auth.onAuthStateChange(async (event, session) => {
      if (event == "PASSWORD_RECOVERY") {
        // user is ready to set a new password
      }
    });
  }, []);

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setError('Supabase is not configured.');
      return;
    }

    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.updateUser({
      password: password
    });

    if (error) {
      setError(error.message);
    } else {
      setSuccess(true);
      setTimeout(() => navigate('/login'), 3000);
    }
    setLoading(false);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-primary-50 flex items-center justify-center p-4 text-slate-900 font-sans">
        <div className="rounded-3xl border border-primary-100 bg-white p-10 max-w-md w-full shadow-xl shadow-primary-500/10 text-center">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
          </div>
          <h1 className="text-2xl font-serif font-bold text-primary-900 mb-2">Password Updated!</h1>
          <p className="text-slate-500 mb-8">Your password has been successfully reset. Redirecting you to login...</p>
          <Link to="/login">
            <Button className="w-full">Go to Login</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary-50 flex items-center justify-center p-4 text-slate-900 font-sans">
      <div className="rounded-3xl border border-primary-100 bg-white p-10 max-w-md w-full shadow-xl shadow-primary-500/10">
        <div className="flex justify-center mb-8">
          <Link to="/" className="flex items-center gap-2">
            <Heart className="h-6 w-6 text-primary-600 fill-primary-600/20" />
            <span className="text-xl font-serif font-bold tracking-tight text-primary-900">Nikah Yuk</span>
          </Link>
        </div>
        <h1 className="text-2xl font-serif font-bold text-primary-900 mb-2 text-center">Set New Password</h1>
        <p className="text-slate-500 mb-8 text-center text-sm">Enter your new password below.</p>
        
        {error && (
          <Alert variant="destructive" className="mb-6">
            {error}
          </Alert>
        )}

        <form className="space-y-4 mb-6" onSubmit={handleUpdatePassword}>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">New Password</label>
            <Input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>
          <Button type="submit" className="w-full mt-2" disabled={loading}>
            {loading ? 'Updating password...' : 'Update Password'}
          </Button>
        </form>
      </div>
    </div>
  );
}
