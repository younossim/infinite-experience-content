import { LucideIcon } from 'lucide-react';

export interface Channel {
  id: string;
  icon: LucideIcon;
  label: string;
  active: boolean;
}

export interface Variant {
  id: string;
  name: string;
  badge?: string;
  sent: string;
  conversion: string;
  openRate: string;
  strategy: string;
  subject: string;
  preview: string;
  headline: string;
  body: string;
  cta: string;
  offer: string;
  productGrid: string | null;
}

export interface MessageLibraryItem {
  id: string;
  name: string;
  tags: string[];
  tone: string;
  subject: string;
  performance: {
    open: string;
    conversion: string;
  };
  usageCount: number;
  badge?: string;
  source: string;
  icon: string;
}

export interface LivePreviewData {
  subject: string;
  preview: string;
  headline: string;
  body: string;
  cta: string;
  offer: string;
  productGrid: string | null;
}
