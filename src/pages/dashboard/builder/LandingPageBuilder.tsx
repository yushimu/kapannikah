import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Save, Eye, Check, Loader2, UploadCloud, MapPin, Music, Video, Image as ImageIcon, Users, Heart, X, Sparkles, FileText, ArrowLeft } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { weddingFormSchema, WeddingFormValues } from './schema';
import { uploadImage } from '../../../lib/storage';
import { generateJSON } from '../../../lib/ai/engine';
import { generateWeddingContentPrompt } from '../../../lib/ai/prompts';
import TemplateRenderer from '../../../templates/engine/TemplateRenderer';
import PublishModal from './PublishModal';

const TABS = [
  { id: 'couple', label: 'Bride & Groom', icon: Heart },
  { id: 'event', label: 'Event Details', icon: MapPin },
  { id: 'media', label: 'Media & Gallery', icon: ImageIcon },
  { id: 'features', label: 'Features', icon: Users },
  { id: 'content', label: 'Website Content', icon: FileText },
];

export default function LandingPageBuilder() {
  const [activeTab, setActiveTab] = useState('couple');
  const [isAutosaving, setIsAutosaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [isPreviewing, setIsPreviewing] = useState(false);
  const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);
  const [publishData, setPublishData] = useState<WeddingFormValues | null>(null);

  const { register, handleSubmit, control, watch, setValue, formState: { errors, isValid } } = useForm<WeddingFormValues>({
    resolver: zodResolver(weddingFormSchema),
    mode: 'onChange',
    defaultValues: {
      enableGift: true,
      enableRSVP: true,
      enableStory: true,
      enableCountdown: true,
      timezone: 'WIB',
      themeId: 'classic'
    }
  });

  const formData = watch();

  // Autosave simulation
  useEffect(() => {
    const timer = setTimeout(() => {
      if (Object.keys(formData).length > 0) {
        setIsAutosaving(true);
        // Simulate API call
        setTimeout(() => {
          setIsAutosaving(false);
          setLastSaved(new Date());
        }, 1000);
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [JSON.stringify(formData)]);

  const onSubmit = (data: WeddingFormValues) => {
    setPublishData(data);
    setIsPublishModalOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldName: keyof WeddingFormValues) => {
    const file = e.target.files?.[0];
    if (file) {
      // Show some loading state or toast ideally
      const url = await uploadImage(file);
      if (url) {
        setValue(fieldName, url, { shouldValidate: true, shouldDirty: true });
      }
    }
  };

  const handleGenerateContent = async () => {
    if (!formData.brideName || !formData.groomName || !formData.weddingDate || !formData.venueName) {
      setAiError('Please fill in the bride name, groom name, wedding date, and venue name before generating content.');
      return;
    }

    setIsGenerating(true);
    setAiError(null);
    try {
      const dataForPrompt = {
        couple: {
          brideName: formData.brideName,
          brideNickname: formData.brideNickname,
          groomName: formData.groomName,
          groomNickname: formData.groomNickname,
        },
        event: {
          weddingDate: formData.weddingDate,
          venueName: formData.venueName,
          venueAddress: formData.venueAddress,
          timeStart: formData.timeStart,
          timezone: formData.timezone || 'WIB'
        },
        media: { galleryUrls: [] },
        features: {
          enableGift: formData.enableGift ?? true,
          enableRSVP: formData.enableRSVP ?? true,
          enableStory: formData.enableStory ?? true,
          enableCountdown: formData.enableCountdown ?? true,
        },
        design: {
          themeId: formData.themeId || 'classic'
        }
      };

      const prompt = generateWeddingContentPrompt(dataForPrompt as any);
      const content = await generateJSON(prompt.system, prompt.user);
      
      setValue('content', content, { shouldValidate: true, shouldDirty: true });
      setActiveTab('content');
    } catch (error: any) {
      setAiError(error.message || 'Failed to generate content. Check your AI settings.');
    } finally {
      setIsGenerating(false);
    }
  };

  if (isPreviewing) {
    const previewData = {
      couple: {
        brideName: formData.brideName || 'Bride Name',
        brideNickname: formData.brideNickname,
        groomName: formData.groomName || 'Groom Name',
        groomNickname: formData.groomNickname,
      },
      event: {
        weddingDate: formData.weddingDate || '2025-01-01',
        timeStart: formData.timeStart || '09:00',
        timeEnd: formData.timeEnd,
        timezone: formData.timezone || 'WIB',
        venueName: formData.venueName || 'Venue Name',
        venueAddress: formData.venueAddress || 'Venue Address',
        googleMapsUrl: formData.googleMapsUrl,
      },
      media: {
        galleryUrls: formData.galleryUrls || [],
        videoUrl: formData.videoUrl,
        musicUrl: formData.musicUrl,
      },
      features: {
        enableGift: !!formData.enableGift,
        enableRSVP: !!formData.enableRSVP,
        enableStory: !!formData.enableStory,
        enableCountdown: !!formData.enableCountdown,
      },
      design: {
        themeId: formData.themeId || 'classic',
        dressCode: formData.dressCode,
      },
      content: formData.content
    };

    return (
      <div className="fixed inset-0 z-50 bg-white overflow-auto flex flex-col">
        <div className="sticky top-0 z-10 bg-white border-b px-6 py-4 flex items-center justify-between shadow-sm">
          <Button variant="outline" onClick={() => setIsPreviewing(false)}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Editor
          </Button>
          <div className="font-medium text-slate-600">
            Previewing: <span className="text-primary-600 font-bold capitalize">{formData.themeId || 'classic'} Theme</span>
          </div>
          <Button onClick={handleSubmit(onSubmit)} className="rounded-xl" disabled={!isValid}>
            <Save className="w-4 h-4 mr-2" />
            Publish
          </Button>
        </div>
        <div className="flex-1 w-full h-full relative">
          <TemplateRenderer templateId={formData.themeId || 'classic'} data={previewData} />
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-6 max-w-6xl mx-auto w-full flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-serif font-bold tracking-tight text-primary-900 dark:text-primary-100">Website Builder</h1>
          <div className="flex items-center gap-2 mt-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">Draft</span>
            {isAutosaving ? (
              <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <Loader2 className="w-3 h-3 animate-spin" /> Saving...
              </span>
            ) : lastSaved ? (
              <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <Check className="w-3 h-3 text-emerald-500" /> Saved {lastSaved.toLocaleTimeString()}
              </span>
            ) : null}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button type="button" onClick={handleGenerateContent} disabled={isGenerating} variant="outline" className="rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 border-purple-200">
            {isGenerating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
            {isGenerating ? 'Generating...' : 'AI Writer'}
          </Button>
          <Button type="button" onClick={() => setIsPreviewing(true)} variant="outline" className="rounded-xl bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
            <Eye className="w-4 h-4 mr-2" />
            Preview
          </Button>
          <Button onClick={handleSubmit(onSubmit)} className="rounded-xl" disabled={!isValid}>
            <Save className="w-4 h-4 mr-2" />
            Publish
          </Button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Tabs */}
        <div className="w-full lg:w-64 flex flex-col gap-2 shrink-0">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                activeTab === tab.id
                  ? 'bg-primary-600 text-white shadow-md shadow-primary-500/20'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-primary-300 dark:hover:border-primary-700/50 hover:bg-primary-50 dark:hover:bg-primary-900/10'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span className="font-medium text-sm">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Form Content */}
        <div className="flex-1 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
          <form className="space-y-8">
            {activeTab === 'couple' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div>
                  <h3 className="text-xl font-serif font-bold text-primary-900 dark:text-primary-100 mb-4">Bride's Details</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</label>
                      <Input {...register('brideName')} placeholder="e.g. Jane Doe" className="bg-slate-50 dark:bg-slate-800/50" />
                      {errors.brideName && <p className="text-xs text-red-500">{errors.brideName.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Nickname</label>
                      <Input {...register('brideNickname')} placeholder="e.g. Jane" className="bg-slate-50 dark:bg-slate-800/50" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Parents' Names</label>
                      <Input {...register('brideParents')} placeholder="e.g. Mr. John & Mrs. Mary" className="bg-slate-50 dark:bg-slate-800/50" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Instagram</label>
                      <Input {...register('brideInstagram')} placeholder="e.g. @janedoe" className="bg-slate-50 dark:bg-slate-800/50" />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Bride's Photo</label>
                      <div className="flex items-center justify-center w-full">
                        {formData.bridePhotoUrl ? (
                           <div className="relative w-full h-32 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
                             <img src={formData.bridePhotoUrl} alt="Bride" loading="lazy" className="w-full h-full object-cover" />
                             <button type="button" onClick={() => setValue('bridePhotoUrl', '')} className="absolute top-2 right-2 p-1 bg-white/80 dark:bg-slate-900/80 rounded-full text-slate-700 dark:text-slate-300 hover:bg-red-50 hover:text-red-600 transition-colors">
                               <X className="w-4 h-4" /> 
                             </button>
                           </div>
                        ) : (
                          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-300 dark:border-slate-700 border-dashed rounded-xl cursor-pointer bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                              <UploadCloud className="w-8 h-8 mb-3 text-slate-400" />
                              <p className="mb-2 text-sm text-slate-500 dark:text-slate-400"><span className="font-semibold text-primary-600 dark:text-primary-400">Click to upload</span> or drag and drop</p>
                            </div>
                            <input type="file" className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, 'bridePhotoUrl')} />
                          </label>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-slate-100 dark:bg-slate-800 w-full" />

                <div>
                  <h3 className="text-xl font-serif font-bold text-primary-900 dark:text-primary-100 mb-4">Groom's Details</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</label>
                      <Input {...register('groomName')} placeholder="e.g. John Smith" className="bg-slate-50 dark:bg-slate-800/50" />
                      {errors.groomName && <p className="text-xs text-red-500">{errors.groomName.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Nickname</label>
                      <Input {...register('groomNickname')} placeholder="e.g. John" className="bg-slate-50 dark:bg-slate-800/50" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Parents' Names</label>
                      <Input {...register('groomParents')} placeholder="e.g. Mr. Robert & Mrs. Sarah" className="bg-slate-50 dark:bg-slate-800/50" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Instagram</label>
                      <Input {...register('groomInstagram')} placeholder="e.g. @johnsmith" className="bg-slate-50 dark:bg-slate-800/50" />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Groom's Photo</label>
                      <div className="flex items-center justify-center w-full">
                        {formData.groomPhotoUrl ? (
                           <div className="relative w-full h-32 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
                             <img src={formData.groomPhotoUrl} alt="Groom" loading="lazy" className="w-full h-full object-cover" />
                             <button type="button" onClick={() => setValue('groomPhotoUrl', '')} className="absolute top-2 right-2 p-1 bg-white/80 dark:bg-slate-900/80 rounded-full text-slate-700 dark:text-slate-300 hover:bg-red-50 hover:text-red-600 transition-colors">
                               <X className="w-4 h-4" /> 
                             </button>
                           </div>
                        ) : (
                          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-300 dark:border-slate-700 border-dashed rounded-xl cursor-pointer bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                              <UploadCloud className="w-8 h-8 mb-3 text-slate-400" />
                              <p className="mb-2 text-sm text-slate-500 dark:text-slate-400"><span className="font-semibold text-primary-600 dark:text-primary-400">Click to upload</span> or drag and drop</p>
                            </div>
                            <input type="file" className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, 'groomPhotoUrl')} />
                          </label>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'event' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div>
                  <h3 className="text-xl font-serif font-bold text-primary-900 dark:text-primary-100 mb-4">Date & Time</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Wedding Date</label>
                      <Input type="date" {...register('weddingDate')} className="bg-slate-50 dark:bg-slate-800/50" />
                      {errors.weddingDate && <p className="text-xs text-red-500">{errors.weddingDate.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Timezone</label>
                      <select {...register('timezone')} className="flex h-12 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 px-4 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500">
                        <option value="WIB">WIB (Western Indonesia Time)</option>
                        <option value="WITA">WITA (Central Indonesia Time)</option>
                        <option value="WIT">WIT (Eastern Indonesia Time)</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Start Time</label>
                      <Input type="time" {...register('timeStart')} className="bg-slate-50 dark:bg-slate-800/50" />
                      {errors.timeStart && <p className="text-xs text-red-500">{errors.timeStart.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">End Time</label>
                      <Input type="time" {...register('timeEnd')} className="bg-slate-50 dark:bg-slate-800/50" />
                    </div>
                  </div>
                </div>

                <div className="h-px bg-slate-100 dark:bg-slate-800 w-full" />

                <div>
                  <h3 className="text-xl font-serif font-bold text-primary-900 dark:text-primary-100 mb-4">Venue Details</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="md:col-span-2 space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Venue Name</label>
                      <Input {...register('venueName')} placeholder="e.g. Grand Ballroom, Hotel Kempinski" className="bg-slate-50 dark:bg-slate-800/50" />
                      {errors.venueName && <p className="text-xs text-red-500">{errors.venueName.message}</p>}
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Full Address</label>
                      <textarea 
                        {...register('venueAddress')} 
                        placeholder="Complete address of the venue..." 
                        className="flex min-h-24 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 px-4 py-3 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                      />
                      {errors.venueAddress && <p className="text-xs text-red-500">{errors.venueAddress.message}</p>}
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Google Maps URL</label>
                      <Input {...register('googleMapsUrl')} placeholder="https://maps.google.com/..." className="bg-slate-50 dark:bg-slate-800/50" />
                      {errors.googleMapsUrl && <p className="text-xs text-red-500">{errors.googleMapsUrl.message}</p>}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'media' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-serif font-bold text-primary-900 dark:text-primary-100">Photo Gallery</h3>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    {/* Placeholder for uploaded images */}
                    <div className="aspect-square bg-slate-100 dark:bg-slate-800 rounded-xl border-2 border-slate-300 dark:border-slate-700 border-dashed flex flex-col items-center justify-center cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                       <UploadCloud className="w-6 h-6 mb-2 text-slate-400" />
                       <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Add Photo</span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Upload up to 10 high-quality photos. Recommended size: 1080x1080px.</p>
                </div>

                <div className="h-px bg-slate-100 dark:bg-slate-800 w-full" />

                <div>
                  <h3 className="text-xl font-serif font-bold text-primary-900 dark:text-primary-100 mb-4">Pre-Wedding Video</h3>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">YouTube or Vimeo URL</label>
                    <div className="flex items-center gap-2">
                      <Video className="w-5 h-5 text-slate-400" />
                      <Input {...register('videoUrl')} placeholder="https://youtube.com/watch?v=..." className="bg-slate-50 dark:bg-slate-800/50 flex-1" />
                    </div>
                  </div>
                </div>

                <div className="h-px bg-slate-100 dark:bg-slate-800 w-full" />

                <div>
                  <h3 className="text-xl font-serif font-bold text-primary-900 dark:text-primary-100 mb-4">Background Music</h3>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Spotify Track URL or Custom Audio Link</label>
                    <div className="flex items-center gap-2">
                      <Music className="w-5 h-5 text-slate-400" />
                      <Input {...register('musicUrl')} placeholder="https://open.spotify.com/track/..." className="bg-slate-50 dark:bg-slate-800/50 flex-1" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'features' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div>
                  <h3 className="text-xl font-serif font-bold text-primary-900 dark:text-primary-100 mb-6">Website Features</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <label className="flex items-start gap-3 p-4 border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-800/50 cursor-pointer hover:border-primary-300 transition-colors">
                      <input type="checkbox" {...register('enableRSVP')} className="mt-1 h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-slate-100">RSVP System</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Allow guests to confirm attendance directly.</p>
                      </div>
                    </label>
                    
                    <label className="flex items-start gap-3 p-4 border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-800/50 cursor-pointer hover:border-primary-300 transition-colors">
                      <input type="checkbox" {...register('enableGift')} className="mt-1 h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-slate-100">Digital Gifts & Angpao</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Provide bank details or QRIS for gifts.</p>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 p-4 border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-800/50 cursor-pointer hover:border-primary-300 transition-colors">
                      <input type="checkbox" {...register('enableCountdown')} className="mt-1 h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-slate-100">Countdown Timer</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Show a live countdown to the wedding day.</p>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 p-4 border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-800/50 cursor-pointer hover:border-primary-300 transition-colors">
                      <input type="checkbox" {...register('enableStory')} className="mt-1 h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-slate-100">Love Story Timeline</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Share the journey of your relationship.</p>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="h-px bg-slate-100 dark:bg-slate-800 w-full" />

                <div>
                  <h3 className="text-xl font-serif font-bold text-primary-900 dark:text-primary-100 mb-4">Additional Information</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Dress Code</label>
                      <Input {...register('dressCode')} placeholder="e.g. Formal, Smart Casual, Black Tie" className="bg-slate-50 dark:bg-slate-800/50" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Color Theme</label>
                      <Input {...register('themeId')} placeholder="e.g. Sage Green, Terracotta" className="bg-slate-50 dark:bg-slate-800/50" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'content' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                {aiError && (
                  <div className="bg-red-50 text-red-700 p-4 rounded-xl text-sm mb-6">
                    {aiError}
                  </div>
                )}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-primary-900 dark:text-primary-100">Website Content</h3>
                    <p className="text-sm text-slate-500 mt-1">Review and edit the content generated by AI.</p>
                  </div>
                  <Button type="button" onClick={handleGenerateContent} disabled={isGenerating} className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl">
                    {isGenerating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
                    Regenerate Content
                  </Button>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Hero Title</label>
                    <Input {...register('content.heroTitle')} className="bg-slate-50 dark:bg-slate-800/50" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Hero Subtitle</label>
                    <Input {...register('content.heroSubtitle')} className="bg-slate-50 dark:bg-slate-800/50" />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Story Title</label>
                    <Input {...register('content.storyTitle')} className="bg-slate-50 dark:bg-slate-800/50" />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Love Story</label>
                    <textarea 
                      {...register('content.storyText')} 
                      className="flex min-h-32 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-y"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Romantic Quote</label>
                    <Input {...register('content.quotes')} className="bg-slate-50 dark:bg-slate-800/50 italic" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Schedule Description</label>
                    <Input {...register('content.scheduleDescription')} className="bg-slate-50 dark:bg-slate-800/50" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Gallery Caption</label>
                    <Input {...register('content.galleryCaption')} className="bg-slate-50 dark:bg-slate-800/50" />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Closing Message</label>
                    <Input {...register('content.closingMessage')} className="bg-slate-50 dark:bg-slate-800/50" />
                  </div>
                  
                  <div className="md:col-span-2 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <h4 className="font-semibold text-slate-800 mb-4">SEO Metadata</h4>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2 md:col-span-2">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">SEO Title</label>
                        <Input {...register('content.seoTitle')} className="bg-slate-50 dark:bg-slate-800/50" />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">SEO Description</label>
                        <textarea 
                          {...register('content.seoDescription')} 
                          className="flex min-h-20 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
      
      <PublishModal 
        isOpen={isPublishModalOpen} 
        onClose={() => setIsPublishModalOpen(false)} 
        data={publishData} 
      />
    </div>
  );
}
