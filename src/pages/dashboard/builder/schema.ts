import { z } from 'zod';

export const weddingFormSchema = z.object({
  // Bride & Groom
  brideName: z.string().min(2, 'Bride name is required'),
  brideNickname: z.string().optional(),
  brideParents: z.string().optional(),
  brideInstagram: z.string().optional(),
  bridePhotoUrl: z.string().optional(),
  
  groomName: z.string().min(2, 'Groom name is required'),
  groomNickname: z.string().optional(),
  groomParents: z.string().optional(),
  groomInstagram: z.string().optional(),
  groomPhotoUrl: z.string().optional(),

  // Event Details
  weddingDate: z.string().min(1, 'Wedding date is required'),
  timeStart: z.string().min(1, 'Start time is required'),
  timeEnd: z.string().optional(),
  timezone: z.string().optional(),
  venueName: z.string().min(2, 'Venue name is required'),
  venueAddress: z.string().min(5, 'Address is required'),
  googleMapsUrl: z.string().url('Must be a valid URL').or(z.string().length(0)).optional(),
  
  // Media
  galleryUrls: z.array(z.string()).optional(),
  videoUrl: z.string().optional(),
  musicUrl: z.string().optional(),

  // Features
  enableGift: z.boolean().optional(),
  enableRSVP: z.boolean().optional(),
  enableStory: z.boolean().optional(),
  enableCountdown: z.boolean().optional(),
  dressCode: z.string().optional(),
  themeId: z.string().optional(),

  // AI Content
  content: z.object({
    heroTitle: z.string(),
    heroSubtitle: z.string(),
    storyTitle: z.string(),
    storyText: z.string(),
    quotes: z.string(),
    scheduleDescription: z.string(),
    galleryCaption: z.string(),
    closingMessage: z.string(),
    seoTitle: z.string(),
    seoDescription: z.string()
  }).optional()
});

export type WeddingFormValues = z.infer<typeof weddingFormSchema>;
