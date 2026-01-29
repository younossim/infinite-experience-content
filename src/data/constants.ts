import { Mail, MessageSquare, Bell, Globe } from 'lucide-react';
import { Channel, Variant, MessageLibraryItem } from '../types';

export const channels: Channel[] = [
  { id: 'email', icon: Mail, label: 'Email', active: true },
  { id: 'sms', icon: MessageSquare, label: 'SMS', active: true },
  { id: 'push', icon: Bell, label: 'Push', active: true },
  { id: 'web', icon: Globe, label: 'Web', active: true }
];

export const variants: Variant[] = [
  {
    id: 'urgency',
    name: 'Urgency Message',
    badge: 'Top performer',
    sent: '8.2K sent',
    conversion: '+23%',
    openRate: '68%',
    strategy: 'Create time pressure. Emphasize low stock and limited-time availability.',
    subject: 'Your cart is waiting—items are selling fast',
    preview: 'Complete your purchase before these items sell out',
    headline: 'Your cart is waiting',
    body: 'Complete your purchase before these items sell out. Your favorites are in high demand right now.',
    cta: 'Complete Your Order',
    offer: 'SAVE15 — 15% off',
    productGrid: 'cart-items'
  },
  {
    id: 'product',
    name: 'Product Reminder',
    sent: '2.4K sent',
    conversion: '+18%',
    openRate: '62%',
    strategy: 'Gentle reminder focused on product value and benefits.',
    subject: 'Still thinking it over? Your items are waiting',
    preview: 'Take another look at what you saved',
    headline: 'Still thinking it over?',
    body: 'Take another look at what you saved. These items match your style perfectly.',
    cta: 'View My Cart',
    offer: 'SAVE15 — 15% off',
    productGrid: 'cart-recs'
  },
  {
    id: 'final',
    name: 'Final Reminder',
    sent: '1.2K sent',
    conversion: '+12%',
    openRate: '55%',
    strategy: 'Last chance messaging with urgency and scarcity.',
    subject: 'Last chance—your cart expires soon',
    preview: 'This is your final reminder',
    headline: 'Last chance',
    body: 'This is your final reminder. Complete checkout within 24 hours or lose these items.',
    cta: 'Checkout Now',
    offer: 'SAVE15 — 15% off',
    productGrid: 'cart-items'
  }
];

export const messageLibrary: MessageLibraryItem[] = [
  {
    id: 'msg-1',
    name: 'Sustainable items in your cart',
    tags: ['cart', 'sustainability'],
    tone: 'Inspirational',
    subject: 'Sustainable items in your cart',
    performance: { open: '73%', conversion: '26%' },
    usageCount: 0,
    badge: 'Trending +34%',
    source: 'AI-generated',
    icon: '🌱'
  },
  {
    id: 'msg-2',
    name: 'Fast shipping on your cart',
    tags: ['cart', 'shipping'],
    tone: 'Helpful',
    subject: 'Fast shipping on your cart items',
    performance: { open: '66%', conversion: '21%' },
    usageCount: 1,
    source: 'Manual',
    icon: '📦'
  },
  {
    id: 'msg-3',
    name: 'Your cart is waiting',
    tags: ['cart', 'urgency', 'scarcity'],
    tone: 'Urgent',
    subject: 'Your cart is waiting—items are selling fast',
    performance: { open: '68%', conversion: '23%' },
    usageCount: 0,
    source: 'AI-generated',
    icon: '⚡'
  },
  {
    id: 'msg-4',
    name: 'Still thinking it over?',
    tags: ['cart', 'helpful'],
    tone: 'Helpful',
    subject: 'Still thinking it over? Your items are waiting',
    performance: { open: '62%', conversion: '18%' },
    usageCount: 1,
    source: 'AI-generated',
    icon: '🛍️'
  },
  {
    id: 'msg-5',
    name: 'Last chance',
    tags: ['cart', 'urgency', 'fomo'],
    tone: 'Urgent',
    subject: 'Last chance—your cart expires soon',
    performance: { open: '55%', conversion: '12%' },
    usageCount: 0,
    source: 'Manual',
    icon: '⏰'
  },
  {
    id: 'msg-6',
    name: 'Extra 20% off',
    tags: ['cart', 'discount'],
    tone: 'Friendly',
    subject: 'Extra 20% off your cart—just for you',
    performance: { open: '71%', conversion: '28%' },
    usageCount: 3,
    source: 'AI-generated',
    icon: '💰'
  }
];
