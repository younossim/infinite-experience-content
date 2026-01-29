import { Channel } from '../types';

interface ChannelSelectorProps {
  channels: Channel[];
  activeChannel: string;
  onChannelChange: (channelId: string) => void;
}

export const ChannelSelector = ({ channels, activeChannel, onChannelChange }: ChannelSelectorProps) => {
  return (
    <div className="flex gap-1 border-b border-gray-200">
      {channels.map(ch => {
        const Icon = ch.icon;
        return (
          <button
            key={ch.id}
            onClick={() => onChannelChange(ch.id)}
            disabled={!ch.active}
            className={`flex items-center gap-2 px-3 py-2 text-sm font-medium border-b-2 ${
              activeChannel === ch.id
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-600'
            }`}
          >
            <Icon size={16} />
            {ch.label}
          </button>
        );
      })}
    </div>
  );
};
