import { Edit3, TrendingUp, Gift, Sparkles } from 'lucide-react';

interface ContentHeaderProps {
  variantCount: number;
  conversionRate: string;
}

export const ContentHeader = ({ variantCount, conversionRate }: ContentHeaderProps) => {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center">
          <Edit3 size={24} className="text-white" />
        </div>
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold text-gray-900">Content</h2>
            <span className="text-sm text-gray-600">Variants: {variantCount}</span>
            <div className="flex items-center gap-1 text-sm text-green-600">
              <TrendingUp size={14} />
              <span>↗ {conversionRate}</span>
            </div>
          </div>
          <p className="text-gray-600 mt-1">
            AI automatically selects the best-performing content for each customer.
          </p>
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
          <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
            Change
          </button>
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
              <div className="text-xs text-gray-600">
                System selects best-performing variant for each customer
              </div>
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
  );
};
