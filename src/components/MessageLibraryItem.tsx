import { MessageLibraryItem as MessageLibraryItemType } from '../types';

interface MessageLibraryItemProps {
  message: MessageLibraryItemType;
  isSelected: boolean;
  onToggle: () => void;
}

export const MessageLibraryItem = ({ message, isSelected, onToggle }: MessageLibraryItemProps) => {
  return (
    <div
      onClick={onToggle}
      className={`border-2 rounded-lg p-3 cursor-pointer ${
        isSelected ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200'
      }`}
    >
      <div className="flex gap-3">
        <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center text-lg">
          {message.icon}
        </div>
        <div className="flex-1">
          <h5 className="font-semibold text-sm">{message.name}</h5>
          <div className="flex gap-2 my-1">
            {message.tags.map(tag => (
              <span key={tag} className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">
                {tag}
              </span>
            ))}
          </div>
          <p className="text-xs text-gray-500 mb-1">"{message.subject}"</p>
          <div className="text-xs">
            <span>Open: {message.performance.open}</span>
            <span className="ml-3 text-green-600">Conv: {message.performance.conversion}</span>
          </div>
        </div>
        <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
          isSelected ? 'bg-indigo-600' : 'border-2 border-gray-300'
        }`}>
          {isSelected && (
            <svg width="10" height="10">
              <path d="M8 2L3 7L1 5" stroke="white" strokeWidth="2" fill="none"/>
            </svg>
          )}
        </div>
      </div>
    </div>
  );
};
