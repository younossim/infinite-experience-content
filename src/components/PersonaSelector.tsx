import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface Persona {
  id: string;
  name: string;
  segment: string;
  icon: string;
  ltv: string;
  lastPurchase: string;
}

const personas: Persona[] = [
  {
    id: 'sarah',
    name: 'Sarah Chen',
    segment: 'Loyalty VIP',
    icon: '🏆',
    ltv: '$2,340',
    lastPurchase: '12 days ago'
  },
  {
    id: 'mike',
    name: 'Mike Johnson',
    segment: 'Frequent Buyer',
    icon: '👤',
    ltv: '$892',
    lastPurchase: '3 days ago'
  },
  {
    id: 'emily',
    name: 'Emily Davis',
    segment: 'High AOV',
    icon: '📈',
    ltv: '$1,540',
    lastPurchase: '8 days ago'
  },
  {
    id: 'alex',
    name: 'Alex Kim',
    segment: 'First Time',
    icon: '👤',
    ltv: '$0',
    lastPurchase: 'Never'
  }
];

export const PersonaSelector = () => {
  const [activePersona, setActivePersona] = useState('sarah');
  const [isExpanded, setIsExpanded] = useState(true);
  const persona = personas.find(p => p.id === activePersona) || personas[0];

  return (
    <div>
      {/* Persona Tabs */}
      <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-2">
        {personas.map(p => (
          <button
            key={p.id}
            onClick={() => setActivePersona(p.id)}
            className={`flex-shrink-0 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              activePersona === p.id
                ? 'bg-indigo-100 text-indigo-700 border-2 border-indigo-500'
                : 'bg-gray-100 text-gray-700 border-2 border-transparent hover:bg-gray-200'
            }`}
          >
            <div className="flex items-center gap-2">
              <span>{p.icon}</span>
              <span>{p.name.split(' ')[0]}</span>
            </div>
          </button>
        ))}
        <button className="flex-shrink-0 px-3 py-2 rounded-lg text-sm font-medium bg-gray-100 text-gray-600 border-2 border-dashed border-gray-300 hover:border-indigo-500 hover:text-indigo-600">
          + Add
        </button>
      </div>

      {/* Persona Details */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div
          className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-start gap-3">
            <div className="text-3xl">{persona.icon}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">{persona.name}</h3>
                <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                  {isExpanded ? (
                    <ChevronUp size={16} className="text-gray-600" />
                  ) : (
                    <ChevronDown size={16} className="text-gray-600" />
                  )}
                </button>
              </div>
              <p className="text-sm text-gray-600">
                {persona.segment} • LTV {persona.ltv}
              </p>
            </div>
          </div>
        </div>

        {isExpanded && (
          <div className="px-4 pb-4 space-y-3">
            <div className="pt-3 border-t border-gray-200">
              <div className="text-sm">
                <div className="font-medium text-gray-900 mb-1">Selected Variant: Urgency Message</div>
                <div className="text-xs text-gray-600">
                  Why: Top performer for {persona.segment} segment (+31% conv)
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-200 flex items-center gap-4 text-xs text-gray-600">
              <div>
                <span className="font-medium">Channel:</span> Email
              </div>
              <div>
                <span className="font-medium">Timing:</span> 6:00 PM
              </div>
              <div>
                <span className="font-medium">Last purchase:</span> {persona.lastPurchase}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
