import { useState } from 'react';
import { Edit3, TrendingUp, Gift, Sparkles } from 'lucide-react';

interface ContentHeaderProps {
  variantCount: number;
  conversionRate: string;
  strategy: string;
  onStrategyChange: (strategy: string) => void;
}

export const ContentHeader = ({ variantCount, conversionRate, strategy, onStrategyChange }: ContentHeaderProps) => {
  const [selectionMode, setSelectionMode] = useState<'ai' | 'weighted' | 'sequential'>('ai');
  const [weightedDistribution, setWeightedDistribution] = useState({
    urgency: 40,
    product: 35,
    final: 25
  });

  const totalPercentage = Object.values(weightedDistribution).reduce((sum, val) => sum + val, 0);

  const handleWeightChange = (variant: string, value: number) => {
    setWeightedDistribution(prev => ({
      ...prev,
      [variant]: Math.max(0, Math.min(100, value))
    }));
  };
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
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Content Strategy
        </label>
        <textarea
          value={strategy}
          onChange={(e) => onStrategyChange(e.target.value)}
          placeholder="Describe your overall messaging approach. What do you want to communicate and how should it feel?"
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
        <p className="mt-2 text-xs text-gray-500">
          Natural language description of your content approach across all variants
        </p>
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
          <label className={`flex items-start gap-2 text-sm cursor-pointer p-3 border-2 rounded-lg ${
            selectionMode === 'ai' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:bg-gray-50'
          }`}>
            <input
              type="radio"
              name="selection"
              checked={selectionMode === 'ai'}
              onChange={() => setSelectionMode('ai')}
              className="text-indigo-600 mt-0.5"
            />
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

          <label className={`flex items-start gap-2 text-sm cursor-pointer p-3 border-2 rounded-lg ${
            selectionMode === 'weighted' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:bg-gray-50'
          }`}>
            <input
              type="radio"
              name="selection"
              checked={selectionMode === 'weighted'}
              onChange={() => setSelectionMode('weighted')}
              className="text-indigo-600 mt-0.5"
            />
            <div className="flex-1">
              <div className="font-medium text-gray-900 mb-1">Weighted</div>
              <div className="text-xs text-gray-600">Set percentage allocation manually</div>
            </div>
          </label>

          {selectionMode === 'weighted' && (
            <div className="ml-8 mt-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="text-sm font-medium text-gray-700 mb-3">Variant Distribution</div>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">Urgency Message</span>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={weightedDistribution.urgency}
                        onChange={(e) => handleWeightChange('urgency', parseInt(e.target.value) || 0)}
                        className="w-16 px-2 py-1 border border-gray-300 rounded text-sm text-center"
                        min="0"
                        max="100"
                      />
                      <span className="text-sm text-gray-600">%</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-indigo-600 h-2 rounded-full transition-all"
                      style={{ width: `${weightedDistribution.urgency}%` }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">Product Reminder</span>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={weightedDistribution.product}
                        onChange={(e) => handleWeightChange('product', parseInt(e.target.value) || 0)}
                        className="w-16 px-2 py-1 border border-gray-300 rounded text-sm text-center"
                        min="0"
                        max="100"
                      />
                      <span className="text-sm text-gray-600">%</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-indigo-600 h-2 rounded-full transition-all"
                      style={{ width: `${weightedDistribution.product}%` }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">Final Reminder</span>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={weightedDistribution.final}
                        onChange={(e) => handleWeightChange('final', parseInt(e.target.value) || 0)}
                        className="w-16 px-2 py-1 border border-gray-300 rounded text-sm text-center"
                        min="0"
                        max="100"
                      />
                      <span className="text-sm text-gray-600">%</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-indigo-600 h-2 rounded-full transition-all"
                      style={{ width: `${weightedDistribution.final}%` }}
                    ></div>
                  </div>
                </div>
                <div className="pt-2 border-t border-gray-300 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">Total:</span>
                  <span className={`text-sm font-bold ${
                    totalPercentage === 100 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {totalPercentage}% {totalPercentage === 100 ? '✓' : ''}
                  </span>
                </div>
              </div>
            </div>
          )}

          <label className={`flex items-start gap-2 text-sm cursor-pointer p-3 border-2 rounded-lg ${
            selectionMode === 'sequential' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:bg-gray-50'
          }`}>
            <input
              type="radio"
              name="selection"
              checked={selectionMode === 'sequential'}
              onChange={() => setSelectionMode('sequential')}
              className="text-indigo-600 mt-0.5"
            />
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
