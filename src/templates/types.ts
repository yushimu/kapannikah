export interface GeneratedContent {
  heroTitle: string;
  heroSubtitle: string;
  storyTitle: string;
  storyText: string;
  quotes: string;
  scheduleDescription: string;
  galleryCaption: string;
  closingMessage: string;
  seoTitle: string;
  seoDescription: string;
}

export interface WeddingData {
  couple: {
    brideName: string;
    brideNickname?: string;
    brideParents?: string;
    brideInstagram?: string;
    bridePhotoUrl?: string;
    groomName: string;
    groomNickname?: string;
    groomParents?: string;
    groomInstagram?: string;
    groomPhotoUrl?: string;
  };
  event: {
    weddingDate: string;
    timeStart: string;
    timeEnd?: string;
    timezone: string;
    venueName: string;
    venueAddress: string;
    googleMapsUrl?: string;
  };
  media: {
    galleryUrls: string[];
    videoUrl?: string;
    musicUrl?: string;
  };
  features: {
    enableGift: boolean;
    enableRSVP: boolean;
    enableStory: boolean;
    enableCountdown: boolean;
  };
  design: {
    themeId: string;
    dressCode?: string;
  };
  content?: GeneratedContent;
}

export interface TemplateProps {
  data: WeddingData;
}
