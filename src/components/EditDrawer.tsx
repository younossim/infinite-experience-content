import { X, Mail } from 'lucide-react';
import { Variant, LivePreviewData, Channel } from '../types';
import { ChannelSelector } from './ChannelSelector';
import { MessagePreview } from './MessagePreview';
import { PersonaSelector } from './PersonaSelector';

interface EditDrawerProps {
  isOpen: boolean;
  variant: Variant | null;
  livePreviewData: LivePreviewData;
  channels: Channel[];
  activeChannel: string;
  onClose: () => void;
  onPreviewDataChange: (data: LivePreviewData) => void;
  onChannelChange: (channelId: string) => void;
  onSendTest: () => void;
}

export const EditDrawer = ({
  isOpen,
  variant,
  livePreviewData,
  channels,
  activeChannel,
  onClose,
  onPreviewDataChange,
  onChannelChange,
  onSendTest
}: EditDrawerProps) => {
  if (!isOpen || !variant) return null;

  const updateField = (field: keyof LivePreviewData, value: string | null) => {
    onPreviewDataChange({ ...livePreviewData, [field]: value });
  };

  // Validation warnings
  const headlineLength = livePreviewData.headline?.length || 0;
  const bodyLength = livePreviewData.body?.length || 0;
  const hasLongHeadline = headlineLength > 60;
  const hasShortBody = bodyLength > 0 && bodyLength < 20;
  const missingStrategy = !variant.strategy || variant.strategy.trim().length === 0;

  return (
    <div className="fixed right-0 top-0 h-full w-[920px] bg-white border-l border-gray-200 shadow-2xl flex z-50">
      {/* Edit Form */}
      <div className="w-[440px] border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <X size={20} className="text-gray-600" />
            </button>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">{variant.name}</h3>
                <span className="text-xs text-green-600 font-medium">✓ Saved 2s ago</span>
              </div>
              <p className="text-sm text-gray-600">Edit content variant</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Strategy</label>
            <textarea
              rows={2}
              defaultValue={variant.strategy}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm resize-none"
            />
            {missingStrategy && (
              <div className="mt-2 flex items-start gap-2 text-xs text-amber-600">
                <span>⚠</span>
                <span>Consider adding a strategy description to help your team understand this variant's purpose</span>
              </div>
            )}
          </div>

          <div className="border-t border-gray-200"></div>

          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700">Copy</label>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Subject Line</label>
              <input
                type="text"
                value={livePreviewData.subject}
                onChange={(e) => updateField('subject', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Preview Text</label>
              <input
                type="text"
                value={livePreviewData.preview}
                onChange={(e) => updateField('preview', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Headline</label>
              <input
                type="text"
                value={livePreviewData.headline}
                onChange={(e) => updateField('headline', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              />
              {hasLongHeadline && (
                <div className="mt-2 flex items-start gap-2 text-xs text-amber-600">
                  <span>⚠</span>
                  <span>Headline is long ({headlineLength} chars). Will be truncated in SMS and push notifications.</span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Body</label>
              <textarea
                rows={4}
                value={livePreviewData.body}
                onChange={(e) => updateField('body', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm resize-none"
              />
              {hasShortBody && (
                <div className="mt-2 flex items-start gap-2 text-xs text-amber-600">
                  <span>⚠</span>
                  <span>Body text is quite short. Consider adding more context to engage customers.</span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Call to Action</label>
              <input
                type="text"
                value={livePreviewData.cta}
                onChange={(e) => updateField('cta', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              />
            </div>
          </div>

          <div className="border-t border-gray-200"></div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Product Grid</label>
            <select
              value={livePreviewData.productGrid || 'none'}
              onChange={(e) => updateField('productGrid', e.target.value === 'none' ? null : e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              <option value="none">No products</option>
              <option value="cart-items">Cart items</option>
              <option value="cart-recs">Cart + recommendations</option>
            </select>
            <p className="mt-2 text-xs text-gray-500">
              Choose whether to display products in the message
            </p>
          </div>

          <div className="border-t border-gray-200"></div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Promotion</label>
            <div className="space-y-3">
              <label className="flex items-start gap-2 text-sm cursor-pointer">
                <input
                  type="radio"
                  name="offer"
                  defaultChecked
                  className="text-indigo-600 mt-0.5"
                />
                <div className="flex-1">
                  <div className="font-medium text-gray-900 mb-1">Use experience default</div>
                  <div className="flex items-center gap-2 p-2 bg-green-50 border border-green-200 rounded">
                    <span className="text-xs font-medium text-gray-900">SAVE15 — 15% off</span>
                  </div>
                </div>
              </label>
              <label className="flex items-start gap-2 text-sm cursor-pointer">
                <input
                  type="radio"
                  name="offer"
                  className="text-indigo-600 mt-0.5"
                />
                <div className="flex-1">
                  <div className="font-medium text-gray-900 mb-2">Override for this variant</div>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                    <option>SAVE15 — 15% off</option>
                    <option>VIP20 — 20% off</option>
                    <option>FREESHIP — Free shipping</option>
                    <option>BOGO50 — Buy one get one 50% off</option>
                  </select>
                </div>
              </label>
            </div>
          </div>

          <div className="border-t border-gray-200"></div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Appearance</label>
            <p className="text-xs text-gray-600 mb-3">Choose how this message should be presented</p>
            <div className="grid grid-cols-3 gap-3 mb-3">
              <label className="cursor-pointer">
                <input type="radio" name="appearance" defaultChecked className="sr-only peer" />
                <div className="border-2 border-gray-200 peer-checked:border-indigo-500 peer-checked:bg-indigo-50 rounded-lg p-3 hover:border-gray-300 transition-colors">
                  <div className="aspect-square bg-gradient-to-br from-blue-50 to-indigo-50 rounded mb-2 flex items-center justify-center">
                    <div className="text-2xl">📧</div>
                  </div>
                  <div className="text-xs font-medium text-center text-gray-900">Standard Cart</div>
                </div>
              </label>
              <label className="cursor-pointer">
                <input type="radio" name="appearance" className="sr-only peer" />
                <div className="border-2 border-gray-200 peer-checked:border-indigo-500 peer-checked:bg-indigo-50 rounded-lg p-3 hover:border-gray-300 transition-colors">
                  <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded mb-2 flex items-center justify-center">
                    <div className="text-2xl">✨</div>
                  </div>
                  <div className="text-xs font-medium text-center text-gray-900">Minimal</div>
                </div>
              </label>
              <label className="cursor-pointer">
                <input type="radio" name="appearance" className="sr-only peer" />
                <div className="border-2 border-gray-200 peer-checked:border-indigo-500 peer-checked:bg-indigo-50 rounded-lg p-3 hover:border-gray-300 transition-colors">
                  <div className="aspect-square bg-gradient-to-br from-purple-50 to-pink-50 rounded mb-2 flex items-center justify-center">
                    <div className="text-2xl">🛍️</div>
                  </div>
                  <div className="text-xs font-medium text-center text-gray-900">Product Focused</div>
                </div>
              </label>
            </div>
            <div className="text-center">
              <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
                Or use custom template from Studio →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Pane */}
      <div className="w-[480px] flex flex-col bg-gray-50">
        <div className="p-6 bg-white border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Preview</h3>
          <PersonaSelector />
          <div className="mt-4">
            <ChannelSelector
              channels={channels}
              activeChannel={activeChannel}
              onChannelChange={onChannelChange}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <MessagePreview data={livePreviewData} channel={activeChannel} />
        </div>

        <div className="p-6 bg-white border-t">
          <button
            onClick={onSendTest}
            className="w-full px-4 py-2.5 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 flex items-center justify-center gap-2"
          >
            <Mail size={16} />
            Send Test Message
          </button>
        </div>
      </div>
    </div>
  );
};
