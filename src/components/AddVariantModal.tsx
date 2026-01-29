import { X } from 'lucide-react';
import { MessageLibraryItem as MessageLibraryItemType } from '../types';
import { MessageLibraryItem } from './MessageLibraryItem';

interface AddVariantModalProps {
  isOpen: boolean;
  onClose: () => void;
  messageLibrary: MessageLibraryItemType[];
  selectedMessages: string[];
  onToggleMessage: (messageId: string) => void;
  onAddMessages: () => void;
}

export const AddVariantModal = ({
  isOpen,
  onClose,
  messageLibrary,
  selectedMessages,
  onToggleMessage,
  onAddMessages
}: AddVariantModalProps) => {
  if (!isOpen) return null;

  const handleClose = () => {
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100]">
      <div className="bg-white rounded-xl w-full max-w-4xl mx-4 h-[80vh] flex flex-col">
        <div className="px-6 py-3 border-b flex-shrink-0">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-lg font-bold">Message Library</h3>
              <p className="text-sm text-gray-600">Select messages</p>
            </div>
            <button onClick={handleClose} className="p-2 hover:bg-gray-100 rounded-lg">
              <X size={20} />
            </button>
          </div>
          <input
            type="text"
            placeholder="Search..."
            className="w-full px-3 py-1.5 border rounded-lg text-sm"
          />
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messageLibrary.map(msg => (
            <MessageLibraryItem
              key={msg.id}
              message={msg}
              isSelected={selectedMessages.includes(msg.id)}
              onToggle={() => onToggleMessage(msg.id)}
            />
          ))}
        </div>

        <div className="px-6 py-3 border-t bg-gray-50 flex justify-between items-center">
          <span className="text-sm">{selectedMessages.length} selected</span>
          <div className="flex gap-3">
            <button
              onClick={handleClose}
              className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              onClick={onAddMessages}
              disabled={selectedMessages.length === 0}
              className="px-4 py-2 rounded-lg text-sm bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-gray-300"
            >
              Add Messages
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
