import React from 'react';
import { WeddingData } from '../types';
import ClassicTheme from '../themes/Classic';
import ElegantTheme from '../themes/Elegant';
import LuxuryTheme from '../themes/Luxury';
import IslamicTheme from '../themes/Islamic';
import ModernTheme from '../themes/Modern';
import MinimalistTheme from '../themes/Minimalist';
import { SEO } from '../components';

interface Props {
  templateId: string;
  data: WeddingData;
}

export default function TemplateRenderer({ templateId, data }: Props) {
  let ThemeComponent;

  switch (templateId) {
    case 'classic':
      ThemeComponent = ClassicTheme;
      break;
    case 'elegant':
      ThemeComponent = ElegantTheme;
      break;
    case 'luxury':
      ThemeComponent = LuxuryTheme;
      break;
    case 'islamic':
      ThemeComponent = IslamicTheme;
      break;
    case 'modern':
      ThemeComponent = ModernTheme;
      break;
    case 'minimalist':
      ThemeComponent = MinimalistTheme;
      break;
    default:
      ThemeComponent = MinimalistTheme;
      break;
  }

  return (
    <>
      <SEO data={data} />
      <ThemeComponent data={data} />
    </>
  );
}
