import React, { useState } from 'react';
import { 
  Mail, MessageSquare, Bell, Globe, ChevronRight,
  Plus, Trash2, GripVertical, Edit3, Sparkles, TrendingUp,
  X, Gift, Info
} from 'lucide-react';

const ContentSectionDesign = () => {
  const [expandedVariant, setExpandedVariant] = useState(null);
  const [activeChannel, setActiveChannel] = useState('email');
  const [addVariantModalOpen, setAddVariantModalOpen] = useState(false);
  const [sendTestModalOpen, setSendTestModalOpen] = useState(false);
  const [editDrawerOpen, setEditDrawerOpen] = useState(false);
  const [activeVariants, setActiveVariants] = useState(['urgency', 'product', 'final']);
  const [selectedLibraryMessages, setSelectedLibraryMessages] = useState([]);
  const [livePreviewData, setLivePreviewData] = useState({
    subject: 'Your cart is waiting—items are selling fast',
    preview: 'Complete your purchase before these items sell out',
    headline: 'Your cart is waiting',
    body: 'Complete your purchase before these items sell out. Your favorites are in high demand right now.',
    cta: 'Complete Your Order',
    offer: 'VIP20 — 20% off',
    productGrid: 'cart-items'
  });

  const channels = [
    { id: 'email', icon: Mail, label: 'Email', active: true },
    { id: 'sms', icon: MessageSquare, label: 'SMS', active: true },
    { id: 'push', icon: Bell, label: 'Push', active: false },
    { id: 'web', icon: Globe, label: 'Web', active: false }
  ];

  const variants = [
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

  const messageLibrary = [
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

  return (
    <div className="min-h-screen bg-gray-50 flex relative">
      <div className="flex-1 p-8">
        <div className="max-w-4xl">
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Edit3 size={24} className="text-white" />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl font-bold text-gray-900">Content</h2>
                  <span className="text-sm text-gray-600">Variants: {activeVariants.length}</span>
                  <div className="flex items-center gap-1 text-sm text-green-600">
                    <TrendingUp size={14} />
                    <span>↗ 23%</span>
                  </div>
                </div>
                <p className="text-gray-600 mt-1">AI automatically selects the best-performing content for each customer.</p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">Default promotion</label>
              <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <Gift size={18} className="text-green-600" />
                  <div>
                    <div className="font-medium text-gray-900">SAVE15 — 15% off</div>
                    <div className="text-xs text-gray-600">Applied to all variants unless overridden</div>
                  </div>
                </div>
                <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">Change</button>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">Selection mode</label>
              <p className="text-xs text-gray-600 mb-3">How should the system choose which variant to send?</p>
              <div className="space-y-2">
                <label className="flex items-start gap-2 text-sm cursor-pointer p-3 border-2 border-indigo-500 bg-indigo-50 rounded-lg">
                  <input type="radio" name="selection" defaultChecked className="text-indigo-600 mt-0.5" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Sparkles size={14} className="text-indigo-600" />
                      <span className="font-medium text-gray-900">AI-optimized</span>
                    </div>
                    <div className="text-xs text-gray-600">System selects best-performing variant for each customer</div>
                  </div>
                </label>
                <label className="flex items-start gap-2 text-sm cursor-pointer p-3 border-2 border-gray-200 rounded-lg hover:bg-gray-50">
                  <input type="radio" name="selection" className="text-indigo-600 mt-0.5" />
                  <div className="flex-1">
                    <div className="font-medium text-gray-900 mb-1">Sequential</div>
                    <div className="text-xs text-gray-600">Send in order across follow-ups</div>
                  </div>
                </label>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {variants.filter(v => activeVariants.includes(v.id)).map((variant) => (
              <div 
                key={variant.id}
                className={`border rounded-lg transition-all cursor-pointer ${
                  expandedVariant === variant.id ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
                onClick={() => {
                  setExpandedVariant(variant.id);
                  setEditDrawerOpen(true);
                  setLivePreviewData({
                    subject: variant.subject,
                    preview: variant.preview,
                    headline: variant.headline,
                    body: variant.body,
                    cta: variant.cta,
                    offer: variant.offer,
                    productGrid: variant.productGrid
                  });
                }}
              >
                <div className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 text-gray-400"><GripVertical size={16} /></div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-gray-900">{variant.name}</h4>
                        {variant.badge && (
                          <span className="px-2 py-0.5 text-xs font-medium bg-green-100 text-green-700 rounded">{variant.badge}</span>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                        <span>{variant.sent}</span>
                        <span>Conv: <strong className="text-green-600">{variant.conversion}</strong></span>
                        <span>Open: <strong>{variant.openRate}</strong></span>
                      </div>
                      <p className="text-sm text-gray-600 italic">"{variant.subject}"</p>
                    </div>
                    <button className="p-1 hover:bg-gray-200 rounded" onClick={(e) => e.stopPropagation()}>
                      <Trash2 size={16} className="text-gray-400" />
                    </button>
                    <div className="text-indigo-600"><ChevronRight size={20} /></div>
                  </div>
                </div>
              </div>
            ))}

            <button onClick={() => setAddVariantModalOpen(true)} className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-indigo-500 hover:bg-indigo-50 transition-colors group">
              <div className="flex items-center justify-center gap-2 text-gray-600 group-hover:text-indigo-600">
                <Plus size={20} />
                <span className="font-medium">Add Content Variant</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {editDrawerOpen && expandedVariant && (
        <div className="fixed right-0 top-0 h-full w-[920px] bg-white border-l border-gray-200 shadow-2xl flex z-50">
          <div className="w-[440px] border-r border-gray-200 flex flex-col">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <button onClick={() => { setEditDrawerOpen(false); setExpandedVariant(null); }} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X size={20} className="text-gray-600" />
                </button>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">{variants.find(v => v.id === expandedVariant)?.name}</h3>
                    <span className="text-xs text-green-600 font-medium">✓ Saved 2s ago</span>
                  </div>
                  <p className="text-sm text-gray-600">Edit content variant</p>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Strategy</label>
                <textarea rows={2} defaultValue={variants.find(v => v.id === expandedVariant)?.strategy} className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm resize-none" />
              </div>

              <div className="border-t border-gray-200"></div>

              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-700">Copy</label>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Subject Line</label>
                  <input type="text" value={livePreviewData.subject} onChange={(e) => setLivePreviewData(p => ({ ...p, subject: e.target.value }))} className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm" />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Preview Text</label>
                  <input type="text" value={livePreviewData.preview} onChange={(e) => setLivePreviewData(p => ({ ...p, preview: e.target.value }))} className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm" />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Headline</label>
                  <input type="text" value={livePreviewData.headline} onChange={(e) => setLivePreviewData(p => ({ ...p, headline: e.target.value }))} className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm" />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Body</label>
                  <textarea rows={4} value={livePreviewData.body} onChange={(e) => setLivePreviewData(p => ({ ...p, body: e.target.value }))} className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm resize-none" />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Call to Action</label>
                  <input type="text" value={livePreviewData.cta} onChange={(e) => setLivePreviewData(p => ({ ...p, cta: e.target.value }))} className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm" />
                </div>
              </div>

              <div className="border-t border-gray-200"></div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Product Grid</label>
                <label className="flex items-center gap-2 text-sm mb-3">
                  <input type="checkbox" checked={livePreviewData.productGrid !== null} onChange={(e) => setLivePreviewData(p => ({ ...p, productGrid: e.target.checked ? 'cart-items' : null }))} className="text-indigo-600 rounded" />
                  <span>Show products in message</span>
                </label>

                {livePreviewData.productGrid && (
                  <div className="ml-6 space-y-2">
                    <label className="flex items-center gap-2 text-sm">
                      <input type="radio" name="pg" checked={livePreviewData.productGrid === 'cart-items'} onChange={() => setLivePreviewData(p => ({ ...p, productGrid: 'cart-items' }))} />
                      <span>Cart items</span>
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                      <input type="radio" name="pg" checked={livePreviewData.productGrid === 'cart-recs'} onChange={() => setLivePreviewData(p => ({ ...p, productGrid: 'cart-recs' }))} />
                      <span>Cart + recommendations</span>
                    </label>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="w-[480px] flex flex-col bg-gray-50">
            <div className="p-6 bg-white border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Message Preview</h3>
              <div className="flex gap-1 border-b border-gray-200">
                {channels.map(ch => {
                  const Icon = ch.icon;
                  return (
                    <button key={ch.id} onClick={() => setActiveChannel(ch.id)} disabled={!ch.active} className={`flex items-center gap-2 px-3 py-2 text-sm font-medium border-b-2 ${activeChannel === ch.id ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-600'}`}>
                      <Icon size={16} />{ch.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-4">
                <div className="text-sm">
                  <div className="text-xs text-gray-600 mb-1">Subject: {livePreviewData.subject}</div>
                  <div className="text-xs text-gray-500">{livePreviewData.preview}</div>
                </div>

                <div className="max-w-sm mx-auto bg-white border rounded-lg overflow-hidden">
                  <div className="h-40 bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
                    <div className="text-5xl">🛒</div>
                  </div>
                  <div className="p-6 space-y-4">
                    <h2 className="text-lg font-bold text-gray-900">{livePreviewData.headline}</h2>
                    <p className="text-sm text-gray-900">{livePreviewData.body}</p>
                    {livePreviewData.productGrid && (
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-gray-50 rounded p-2 text-center">
                          <div className="text-2xl mb-1">👕</div>
                          <div className="text-xs">$29.99</div>
                        </div>
                        <div className="bg-gray-50 rounded p-2 text-center">
                          <div className="text-2xl mb-1">👖</div>
                          <div className="text-xs">$79.99</div>
                        </div>
                      </div>
                    )}
                    <div className="inline-flex items-center gap-2 px-3 py-2 bg-green-50 border border-green-200 rounded">
                      <Gift size={14} className="text-green-600" />
                      <span className="text-xs font-medium">{livePreviewData.offer}</span>
                    </div>
                    <button className="w-full py-3 bg-gray-900 text-white text-sm rounded-lg font-medium">{livePreviewData.cta}</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white border-t">
              <button onClick={() => setSendTestModalOpen(true)} className="w-full px-4 py-2.5 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 flex items-center justify-center gap-2">
                <Mail size={16} />Send Test Message
              </button>
            </div>
          </div>
        </div>
      )}

      {addVariantModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100]">
          <div className="bg-white rounded-xl w-full max-w-4xl mx-4 h-[80vh] flex flex-col">
            <div className="px-6 py-3 border-b flex-shrink-0">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-lg font-bold">Message Library</h3>
                  <p className="text-sm text-gray-600">Select messages</p>
                </div>
                <button onClick={() => { setAddVariantModalOpen(false); setSelectedLibraryMessages([]); }} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X size={20} />
                </button>
              </div>
              <input type="text" placeholder="Search..." className="w-full px-3 py-1.5 border rounded-lg text-sm" />
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messageLibrary.map(msg => {
                const sel = selectedLibraryMessages.includes(msg.id);
                return (
                  <div key={msg.id} onClick={() => setSelectedLibraryMessages(prev => prev.includes(msg.id) ? prev.filter(i => i !== msg.id) : [...prev, msg.id])} className={`border-2 rounded-lg p-3 cursor-pointer ${sel ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200'}`}>
                    <div className="flex gap-3">
                      <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center text-lg">{msg.icon}</div>
                      <div className="flex-1">
                        <h5 className="font-semibold text-sm">{msg.name}</h5>
                        <div className="flex gap-2 my-1">
                          {msg.tags.map(t => <span key={t} className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">{t}</span>)}
                        </div>
                        <p className="text-xs text-gray-500 mb-1">"{msg.subject}"</p>
                        <div className="text-xs">
                          <span>Open: {msg.performance.open}</span>
                          <span className="ml-3 text-green-600">Conv: {msg.performance.conversion}</span>
                        </div>
                      </div>
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center ${sel ? 'bg-indigo-600' : 'border-2 border-gray-300'}`}>
                        {sel && <svg width="10" height="10"><path d="M8 2L3 7L1 5" stroke="white" strokeWidth="2" fill="none"/></svg>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="px-6 py-3 border-t bg-gray-50 flex justify-between items-center">
              <span className="text-sm">{selectedLibraryMessages.length} selected</span>
              <div className="flex gap-3">
                <button onClick={() => { setAddVariantModalOpen(false); setSelectedLibraryMessages([]); }} className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-100">Cancel</button>
                <button onClick={() => { setAddVariantModalOpen(false); setSelectedLibraryMessages([]); }} disabled={selectedLibraryMessages.length === 0} className="px-4 py-2 rounded-lg text-sm bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-gray-300">Add Messages</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {sendTestModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100]">
          <div className="bg-white rounded-lg w-full max-w-md mx-4">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Send Test</h3>
                <button onClick={() => setSendTestModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X size={20} /></button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input type="email" placeholder="you@example.com" className="w-full px-3 py-2 border rounded-lg text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Sample Customer</label>
                <select className="w-full px-3 py-2 border rounded-lg text-sm">
                  <option>Sarah Chen (Loyalty VIP)</option>
                  <option>Mike Johnson</option>
                </select>
              </div>
            </div>
            <div className="p-6 border-t flex justify-end gap-3">
              <button onClick={() => setSendTestModalOpen(false)} className="px-4 py-2 border rounded-lg text-sm">Cancel</button>
              <button onClick={() => setSendTestModalOpen(false)} className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm">Send Test</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentSectionDesign;