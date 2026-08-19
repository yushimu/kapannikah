import React, { useState } from 'react';
import { X, Check, Globe, Share2, Copy, MessageCircle, ExternalLink } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { WeddingFormValues } from './schema';
import { supabase } from '../../../lib/supabase';

interface PublishModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: WeddingFormValues | null;
}

export default function PublishModal({ isOpen, onClose, data }: PublishModalProps) {
  const [step, setStep] = useState<'setup' | 'publishing' | 'success'>('setup');
  const [slug, setSlug] = useState('');
  const [error, setError] = useState<string | null>(null);
  
  if (!isOpen || !data) return null;

  const baseUrl = 'https://nikahyuk.com/';
  const fullUrl = `${baseUrl}${slug}`;

  const validateSlug = (s: string) => {
    return /^[a-z0-9-]+$/.test(s);
  };

  const handlePublish = async () => {
    if (!slug) {
      setError('Custom URL is required');
      return;
    }
    if (!validateSlug(slug)) {
      setError('URL can only contain lowercase letters, numbers, and hyphens');
      return;
    }
    
    setError(null);
    setStep('publishing');

    // Simulate API call for slug uniqueness and saving
    setTimeout(() => {
      setStep('success');
    }, 1500);
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      alert('Link copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const shareWhatsApp = () => {
    const text = encodeURIComponent(`You're invited to the wedding of ${data.brideName} & ${data.groomName}! View our invitation here: ${fullUrl}`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const shareFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(fullUrl)}`, '_blank');
  };

  const shareInstagram = async () => {
    await copyToClipboard(fullUrl);
    window.open('https://instagram.com', '_blank');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <h2 className="text-xl font-serif font-bold text-slate-900">
            {step === 'success' ? 'Published Successfully! 🎉' : 'Publish Landing Page'}
          </h2>
          {step !== 'publishing' && (
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <div className="p-6 flex-1 overflow-y-auto">
          {step === 'setup' && (
            <div className="space-y-6">
              <div className="bg-blue-50 text-blue-800 p-4 rounded-2xl flex items-start gap-3">
                <Globe className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold text-blue-900 mb-1">Almost there!</p>
                  <p>Choose a custom URL for your wedding invitation. Keep it simple and memorable for your guests.</p>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Custom URL Slug</label>
                <div className="flex rounded-xl overflow-hidden border border-slate-200 focus-within:ring-2 focus-within:ring-primary-500 focus-within:border-primary-500 transition-shadow">
                  <div className="bg-slate-50 px-4 py-3 text-slate-500 border-r border-slate-200 text-sm flex items-center">
                    nikahyuk.com/
                  </div>
                  <input 
                    type="text" 
                    value={slug}
                    onChange={(e) => {
                      setSlug(e.target.value.toLowerCase());
                      setError(null);
                    }}
                    placeholder="romeo-juliet"
                    className="flex-1 px-4 py-3 text-sm text-slate-900 focus:outline-none"
                  />
                </div>
                {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
                <p className="text-xs text-slate-500">Only lowercase letters, numbers, and hyphens.</p>
              </div>
            </div>
          )}

          {step === 'publishing' && (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-primary-500 rounded-full border-t-transparent animate-spin"></div>
              </div>
              <div>
                <p className="font-medium text-slate-900">Publishing your invitation...</p>
                <p className="text-sm text-slate-500">Generating SSL certificate and optimizing assets.</p>
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="space-y-8 flex flex-col items-center text-center">
              <div className="bg-green-50 text-green-700 p-4 rounded-2xl w-full">
                <p className="font-medium">Your website is now live!</p>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                <QRCodeSVG value={fullUrl} size={160} level="H" includeMargin />
              </div>

              <div className="w-full">
                <div className="flex items-center gap-2 p-2 bg-slate-50 border border-slate-200 rounded-xl mb-6">
                  <span className="text-sm text-slate-600 truncate flex-1 px-2 select-all">{fullUrl}</span>
                  <Button variant="outline" size="sm" onClick={() => copyToClipboard(fullUrl)} className="shrink-0 bg-white">
                    <Copy className="w-4 h-4 mr-2" />
                    Copy
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => window.open(fullUrl, '_blank')} className="shrink-0 bg-white">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <Button variant="outline" onClick={shareWhatsApp} className="border-green-200 text-green-700 hover:bg-green-50 px-2 text-xs md:text-sm">
                    <MessageCircle className="w-4 h-4 mr-1 md:mr-2 shrink-0" />
                    WhatsApp
                  </Button>
                  <Button variant="outline" onClick={shareFacebook} className="border-blue-200 text-blue-700 hover:bg-blue-50 px-2 text-xs md:text-sm">
                    <svg className="w-4 h-4 mr-1 md:mr-2 shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" /></svg>
                    Facebook
                  </Button>
                  <Button variant="outline" onClick={shareInstagram} className="border-pink-200 text-pink-700 hover:bg-pink-50 px-2 text-xs md:text-sm">
                    <svg className="w-4 h-4 mr-1 md:mr-2 shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                    Instagram
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        {step === 'setup' && (
          <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
            <Button variant="ghost" onClick={onClose}>Cancel</Button>
            <Button onClick={handlePublish}>Publish Now</Button>
          </div>
        )}
        {step === 'success' && (
          <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-center">
            <Button onClick={onClose} className="w-full">Done</Button>
          </div>
        )}
      </div>
    </div>
  );
}
