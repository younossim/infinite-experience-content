import { X, Mail } from 'lucide-react';
import { Variant, LivePreviewData, Channel } from '../types';
import { ChannelSelector } from './ChannelSelector';
import { MessagePreview } from './MessagePreview';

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
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Body</label>
              <textarea
                rows={4}
                value={livePreviewData.body}
                onChange={(e) => updateField('body', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm resize-none"
              />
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
        </div>
      </div>

      {/* Preview Pane */}
      <div className="w-[480px] flex flex-col bg-gray-50">
        <div className="p-6 bg-white border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Message Preview</h3>
          <ChannelSelector
            channels={channels}
            activeChannel={activeChannel}
            onChannelChange={onChannelChange}
          />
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
