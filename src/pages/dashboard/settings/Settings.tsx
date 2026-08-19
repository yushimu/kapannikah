import React, { useState } from 'react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Avatar } from '../../../components/ui/Avatar';
import { useAuth } from '../../../contexts/AuthContext';
import { supabase } from '../../../lib/supabase';
import { Alert } from '../../../components/ui/Alert';

import AISettings from './AISettings';

export default function Settings() {

  const { user } = useAuth();
  const [fullName, setFullName] = useState(user?.user_metadata?.full_name || '');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    
    setLoading(true);
    setMessage(null);
    
    const { error } = await supabase.auth.updateUser({
      data: { full_name: fullName }
    });

    if (error) {
      setMessage({ type: 'error', text: error.message });
    } else {
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    }
    
    setLoading(false);
  };

  return (
    <div className="flex-1 p-6 max-w-4xl mx-auto w-full flex flex-col gap-6">
      <h1 className="text-3xl font-serif font-bold tracking-tight text-primary-900">Settings</h1>
      
      <div className="rounded-3xl border border-primary-100 bg-white p-8 shadow-sm shadow-primary-500/5">
        <h2 className="text-xl font-serif font-bold text-primary-900 mb-6">Profile Information</h2>
        
        {message && (
          <Alert variant={message.type === 'success' ? 'success' : 'destructive'} className="mb-6">
            {message.text}
          </Alert>
        )}

        <form onSubmit={handleUpdateProfile} className="space-y-6 max-w-md">
          <div className="flex items-center gap-6">
            <Avatar fallback={user?.email?.charAt(0).toUpperCase() || 'U'} size="xl" className="h-20 w-20 text-2xl" />
            <div>
              <p className="text-sm font-medium text-slate-700 mb-2">Profile Picture</p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" type="button">Change</Button>
                <Button variant="ghost" size="sm" type="button" className="text-red-600 hover:text-red-700 hover:bg-red-50">Remove</Button>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <Input 
                type="text" 
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="John Doe" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
              <Input 
                type="email" 
                value={user?.email || ''} 
                disabled 
                className="bg-slate-50 text-slate-500"
              />
              <p className="text-xs text-slate-500 mt-1">Your email address cannot be changed here.</p>
            </div>
          </div>
          
          <Button type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Save Changes'}
          </Button>
        </form>
      </div>

      <AISettings />

      <div className="rounded-3xl border border-red-200 bg-red-50/50 p-8 shadow-sm">
        <h2 className="text-xl font-serif font-bold text-red-900 mb-2">Danger Zone</h2>
        <p className="text-sm text-red-700 mb-6 max-w-xl">
          Permanently delete your account and all of your content. This action cannot be undone.
        </p>
        <Button variant="outline" className="border-red-200 text-red-700 hover:bg-red-100">
          Delete Account
        </Button>
      </div>
    </div>
  );
}
