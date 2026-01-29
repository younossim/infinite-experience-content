import { Gift } from 'lucide-react';
import { LivePreviewData } from '../types';

interface MessagePreviewProps {
  data: LivePreviewData;
  channel: string;
}

const EmailPreview = ({ data }: { data: LivePreviewData }) => (
  <>
    <div className="text-sm mb-4">
      <div className="text-xs text-gray-600 mb-1">Subject: {data.subject}</div>
      <div className="text-xs text-gray-500">{data.preview}</div>
    </div>

    <div className="max-w-md mx-auto bg-white rounded-lg overflow-hidden shadow-lg border border-gray-200">
      {/* Email Header */}
      <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">L</span>
          </div>
          <div>
            <div className="font-bold text-sm text-gray-900">LUXE & CO.</div>
            <div className="text-xs text-gray-500">hello@luxeandco.com</div>
          </div>
        </div>
        <div className="text-xs text-gray-400">2m ago</div>
      </div>

      {/* Hero Banner */}
      <div className="relative h-48 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-2">✨</div>
            <div className="text-xs font-semibold text-indigo-600 tracking-widest uppercase">Premium Collection</div>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-4 right-4 w-20 h-20 bg-indigo-200 rounded-full opacity-20"></div>
        <div className="absolute bottom-4 left-4 w-16 h-16 bg-purple-200 rounded-full opacity-20"></div>
      </div>

      {/* Email Body */}
      <div className="p-6 space-y-5">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{data.headline}</h2>
          <p className="text-sm text-gray-600 leading-relaxed">{data.body}</p>
        </div>

        {/* Offer Badge */}
        {data.offer && (
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-lg p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Gift size={18} className="text-green-600" />
              <span className="text-lg font-bold text-gray-900">{data.offer.split('—')[0].trim()}</span>
            </div>
            <div className="text-sm text-green-700 font-medium">
              {data.offer.split('—')[1]?.trim() || 'Limited Time Offer'}
            </div>
            <div className="text-xs text-gray-600 mt-2">Use code at checkout</div>
          </div>
        )}

        {/* Product Grid */}
        {data.productGrid && (
          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 text-center">
              Items in your cart
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg overflow-hidden border border-gray-200">
                <div className="aspect-square bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                  <span className="text-4xl">👕</span>
                </div>
                <div className="p-3 text-center">
                  <div className="text-xs font-medium text-gray-900 mb-1">Cotton Tee</div>
                  <div className="text-sm font-bold text-gray-900">$29.99</div>
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg overflow-hidden border border-gray-200">
                <div className="aspect-square bg-gradient-to-br from-indigo-100 to-indigo-200 flex items-center justify-center">
                  <span className="text-4xl">👖</span>
                </div>
                <div className="p-3 text-center">
                  <div className="text-xs font-medium text-gray-900 mb-1">Slim Jeans</div>
                  <div className="text-sm font-bold text-gray-900">$79.99</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CTA Button */}
        <button className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm rounded-lg font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-md">
          {data.cta} →
        </button>

        {/* Secondary CTA */}
        <div className="text-center">
          <a href="#" className="text-xs text-indigo-600 hover:underline font-medium">
            View in browser →
          </a>
        </div>
      </div>

      {/* Email Footer */}
      <div className="bg-gray-50 border-t border-gray-200 px-6 py-6">
        <div className="flex justify-center gap-4 mb-4">
          <a href="#" className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-sm hover:bg-gray-300">
            📘
          </a>
          <a href="#" className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-sm hover:bg-gray-300">
            📷
          </a>
          <a href="#" className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-sm hover:bg-gray-300">
            🐦
          </a>
        </div>
        <div className="text-center space-y-2">
          <div className="text-xs font-semibold text-gray-900">LUXE & CO.</div>
          <div className="text-xs text-gray-600">123 Fashion Ave, New York, NY 10001</div>
          <div className="flex justify-center gap-3 text-xs text-gray-500">
            <a href="#" className="hover:text-gray-700">Preferences</a>
            <span>•</span>
            <a href="#" className="hover:text-gray-700">Unsubscribe</a>
            <span>•</span>
            <a href="#" className="hover:text-gray-700">Help</a>
          </div>
          <div className="text-xs text-gray-400 pt-2">
            You're receiving this because you signed up for LUXE & CO. updates
          </div>
        </div>
      </div>
    </div>
  </>
);

const SMSPreview = ({ data }: { data: LivePreviewData }) => (
  <div className="max-w-sm mx-auto">
    <div className="mb-4 text-center">
      <div className="text-xs text-gray-500 mb-2">SMS Preview</div>
    </div>

    {/* iPhone-style frame */}
    <div className="bg-gray-900 rounded-[3rem] p-3 shadow-2xl w-[320px] mx-auto">
      <div className="bg-white rounded-[2.5rem] overflow-hidden h-[650px] flex flex-col">
        {/* Status bar */}
        <div className="bg-gray-50 px-6 py-2 flex items-center justify-between flex-shrink-0">
          <span className="text-xs font-semibold">9:41</span>
          <div className="flex items-center gap-1">
            <div className="text-xs">📶</div>
            <div className="text-xs">📡</div>
            <div className="text-xs">🔋</div>
          </div>
        </div>

        {/* Messages header */}
        <div className="bg-gray-100 px-4 py-3 border-b flex items-center gap-3 flex-shrink-0">
          <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center text-white text-xs font-bold">
            S
          </div>
          <div className="flex-1">
            <div className="font-semibold text-sm">Store Name</div>
            <div className="text-xs text-gray-500">SMS</div>
          </div>
        </div>

        {/* Message bubble */}
        <div className="p-4 flex-1 bg-white overflow-y-auto">
          <div className="flex justify-start mb-2">
            <div className="max-w-[85%]">
              <div className="bg-gray-200 rounded-2xl rounded-tl-sm px-4 py-3">
                <p className="text-sm text-gray-900 whitespace-pre-wrap">
                  {data.headline && `${data.headline}\n\n`}
                  {data.body}
                  {data.offer && `\n\n🎁 ${data.offer}`}
                  {data.cta && `\n\n${data.cta}: https://shop.co/cart`}
                </p>
              </div>
              <div className="text-xs text-gray-500 mt-1 ml-2">now</div>
            </div>
          </div>
        </div>

        {/* iMessage input bar */}
        <div className="bg-gray-100 px-4 py-3 border-t flex items-center gap-2 flex-shrink-0">
          <div className="flex-1 bg-white rounded-full px-4 py-2 text-xs text-gray-400">
            iMessage
          </div>
          <div className="text-blue-500 text-lg">↑</div>
        </div>
      </div>
    </div>
  </div>
);

const PushPreview = ({ data }: { data: LivePreviewData }) => (
  <div className="max-w-sm mx-auto">
    <div className="mb-4 text-center">
      <div className="text-xs text-gray-500 mb-2">Push Notification Preview</div>
    </div>

    {/* Phone screen */}
    <div className="bg-gray-900 rounded-[3rem] p-3 shadow-2xl w-[320px] mx-auto">
      <div className="bg-gradient-to-b from-blue-500 to-purple-600 rounded-[2.5rem] overflow-hidden h-[650px] p-4 flex flex-col">
        {/* Status bar */}
        <div className="px-2 py-2 flex items-center justify-between text-white flex-shrink-0">
          <span className="text-xs font-semibold">9:41</span>
          <div className="flex items-center gap-1 text-xs">
            <span>📶</span>
            <span>📡</span>
            <span>🔋</span>
          </div>
        </div>

        {/* Time display */}
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-white text-7xl font-light mb-2">9:41</div>
            <div className="text-white text-lg font-light">Tuesday, January 29</div>
          </div>
        </div>

        {/* Notification card */}
        <div className="mb-8 bg-white rounded-xl overflow-hidden shadow-lg flex-shrink-0">
          <div className="p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-xl">🛒</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-sm text-gray-900">Store Name</span>
                  <span className="text-xs text-gray-500">now</span>
                </div>
                <div className="font-medium text-sm text-gray-900 mb-1">
                  {data.headline}
                </div>
                <div className="text-sm text-gray-600 line-clamp-2">
                  {data.body}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const WebPreview = ({ data }: { data: LivePreviewData }) => (
  <div className="max-w-md mx-auto">
    <div className="mb-4 text-center">
      <div className="text-xs text-gray-500 mb-2">Web Browser Notification</div>
    </div>

    {/* Browser notification */}
    <div className="bg-white border border-gray-300 rounded-lg shadow-xl overflow-hidden">
      <div className="flex items-start gap-3 p-4">
        <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
          <span className="text-2xl">🛒</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-1">
            <div className="font-semibold text-gray-900">Store Name</div>
            <button className="text-gray-400 hover:text-gray-600">✕</button>
          </div>
          <div className="font-medium text-gray-900 mb-1">
            {data.headline}
          </div>
          <div className="text-sm text-gray-600 mb-3">
            {data.body}
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-md hover:bg-indigo-700 font-medium">
              {data.cta}
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 text-sm rounded-md hover:bg-gray-200">
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>

    {/* Browser banner alternative */}
    <div className="mt-8 bg-white border border-gray-300 shadow-lg rounded-lg">
      <div className="p-4 flex items-center gap-4">
        <div className="text-3xl">🛒</div>
        <div className="flex-1">
          <div className="font-semibold text-gray-900 mb-1">{data.headline}</div>
          <div className="text-sm text-gray-600">{data.body}</div>
        </div>
        <button className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-md hover:bg-indigo-700 font-medium whitespace-nowrap">
          {data.cta}
        </button>
      </div>
    </div>
  </div>
);

export const MessagePreview = ({ data, channel }: MessagePreviewProps) => {
  return (
    <div className="space-y-4">
      {channel === 'email' && <EmailPreview data={data} />}
      {channel === 'sms' && <SMSPreview data={data} />}
      {channel === 'push' && <PushPreview data={data} />}
      {channel === 'web' && <WebPreview data={data} />}
    </div>
  );
};
