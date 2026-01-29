import { useState } from 'react';
import { X } from 'lucide-react';

interface SendTestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SendTestModal = ({ isOpen, onClose }: SendTestModalProps) => {
  const [email, setEmail] = useState('');
  const [customer, setCustomer] = useState('Sarah Chen (Loyalty VIP)');

  if (!isOpen) return null;

  const handleSendTest = () => {
    // In a real app, this would send the test message
    console.log('Sending test to:', email, 'using customer:', customer);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100]">
      <div className="bg-white rounded-lg w-full max-w-md mx-4 shadow-2xl">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Send Test</h3>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X size={20} className="text-gray-500" />
            </button>
          </div>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sample Customer Data
            </label>
            <select
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              <option>Sarah Chen (Loyalty VIP)</option>
              <option>Mike Johnson</option>
              <option>Emma Davis</option>
              <option>John Smith</option>
            </select>
            <p className="mt-2 text-xs text-gray-500">
              The test will use this customer's data for personalization
            </p>
          </div>
        </div>
        <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSendTest}
            disabled={!email}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            Send Test
          </button>
        </div>
      </div>
    </div>
  );
};
