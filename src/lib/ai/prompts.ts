import { WeddingData, GeneratedContent } from '../../templates/types';

export const generateWeddingContentPrompt = (data: WeddingData): { system: string; user: string } => {
  const system = `You are an expert wedding copywriter. Your task is to generate beautiful, engaging, and personalized content for a wedding website based on the provided data.
You must return a JSON object that strictly matches the following schema:
{
  "heroTitle": "Short, catchy title for the hero section (e.g., 'The Wedding of X & Y')",
  "heroSubtitle": "A short elegant subtitle (e.g., 'Join us in celebrating our love')",
  "storyTitle": "A title for their love story section",
  "storyText": "A 2-3 paragraph beautifully written story about the couple. Make it romantic but natural.",
  "quotes": "A short romantic quote that fits the couple",
  "scheduleDescription": "A short inviting sentence about the wedding schedule",
  "galleryCaption": "A short caption for their photo gallery",
  "closingMessage": "A heartfelt thank you message to close the website",
  "seoTitle": "SEO optimized page title (max 60 chars)",
  "seoDescription": "SEO optimized meta description (max 160 chars)"
}`;

  const user = `Please generate wedding content for the following couple:
Bride: ${data.couple.brideName} (${data.couple.brideNickname || ''})
Groom: ${data.couple.groomName} (${data.couple.groomNickname || ''})
Date: ${data.event.weddingDate}
Venue: ${data.event.venueName}, ${data.event.venueAddress}
Theme style: ${data.design.themeId}

Write in a tone that is elegant and romantic. Ensure the JSON is well-formatted.`;

  return { system, user };
};
