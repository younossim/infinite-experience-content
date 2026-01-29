import { GripVertical, Trash2, ChevronRight, Mail, MessageSquare, Bell, Globe } from 'lucide-react';
import { Variant } from '../types';

interface VariantCardProps {
  variant: Variant;
  isExpanded: boolean;
  onClick: () => void;
  onDelete: (e: React.MouseEvent) => void;
}

export const VariantCard = ({ variant, isExpanded, onClick, onDelete }: VariantCardProps) => {
  return (
    <div
      className={`border rounded-lg transition-all cursor-pointer ${
        isExpanded ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 bg-white hover:border-gray-300'
      }`}
      onClick={onClick}
    >
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className="mt-1 text-gray-400">
            <GripVertical size={16} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-semibold text-gray-900">{variant.name}</h4>
              {variant.badge && (
                <span className="px-2 py-0.5 text-xs font-medium bg-green-100 text-green-700 rounded">
                  {variant.badge}
                </span>
              )}
            </div>
            <div className="flex items-center gap-3 mb-2">
              <div className="flex items-center gap-1">
                <Mail size={14} className="text-indigo-600" />
                <MessageSquare size={14} className="text-indigo-600" />
                <Bell size={14} className="text-indigo-600" />
                <Globe size={14} className="text-gray-400" />
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span>{variant.sent}</span>
                <span>
                  Conv: <strong className="text-green-600">{variant.conversion}</strong>
                </span>
                <span>
                  Open: <strong>{variant.openRate}</strong>
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-600 italic">"{variant.subject}"</p>
          </div>
          <button
            className="p-1 hover:bg-gray-200 rounded"
            onClick={onDelete}
          >
            <Trash2 size={16} className="text-gray-400" />
          </button>
          <div className="text-indigo-600">
            <ChevronRight size={20} />
          </div>
        </div>
      </div>
    </div>
  );
};
