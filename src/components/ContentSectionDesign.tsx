import { useState } from 'react';
import { Plus } from 'lucide-react';
import { LivePreviewData, Variant } from '../types';
import { channels, variants as initialVariants, messageLibrary } from '../data/constants';
import {
  ContentHeader,
  VariantCard,
  EditDrawer,
  AddVariantModal,
  SendTestModal
} from './';

const ContentSectionDesign = () => {
  const [expandedVariant, setExpandedVariant] = useState<string | null>(null);
  const [activeChannel, setActiveChannel] = useState('email');
  const [addVariantModalOpen, setAddVariantModalOpen] = useState(false);
  const [sendTestModalOpen, setSendTestModalOpen] = useState(false);
  const [editDrawerOpen, setEditDrawerOpen] = useState(false);
  const [allVariants, setAllVariants] = useState<Variant[]>(initialVariants);
  const [activeVariants, setActiveVariants] = useState(['urgency', 'product', 'final']);
  const [selectedLibraryMessages, setSelectedLibraryMessages] = useState<string[]>([]);
  const [contentStrategy, setContentStrategy] = useState('Send personalized messages emphasizing urgency and product value. Test different angles to optimize conversion.');
  const [livePreviewData, setLivePreviewData] = useState<LivePreviewData>({
    subject: 'Your cart is waiting—items are selling fast',
    preview: 'Complete your purchase before these items sell out',
    headline: 'Your cart is waiting',
    body: 'Complete your purchase before these items sell out. Your favorites are in high demand right now.',
    cta: 'Complete Your Order',
    offer: 'VIP20 — 20% off',
    productGrid: 'cart-items'
  });

  const handleVariantClick = (variantId: string) => {
    const variant = allVariants.find(v => v.id === variantId);
    if (!variant) return;

    setExpandedVariant(variantId);
    setEditDrawerOpen(true);
    setLivePreviewData({
      subject: variant.subject,
      preview: variant.preview,
      headline: variant.headline,
      body: variant.body,
      cta: variant.cta,
      offer: variant.offer,
      productGrid: variant.productGrid
    });
  };

  const handleCloseDrawer = () => {
    setEditDrawerOpen(false);
    setExpandedVariant(null);
  };

  const handleToggleLibraryMessage = (messageId: string) => {
    setSelectedLibraryMessages(prev =>
      prev.includes(messageId)
        ? prev.filter(id => id !== messageId)
        : [...prev, messageId]
    );
  };

  const handleAddMessages = () => {
    // Convert selected messages to variants
    const newVariants: Variant[] = selectedLibraryMessages.map(msgId => {
      const message = messageLibrary.find(m => m.id === msgId);
      if (!message) return null;

      // Create a variant from the library message
      return {
        id: message.id,
        name: message.name,
        badge: message.badge,
        sent: '0 sent',
        conversion: message.performance.conversion,
        openRate: message.performance.open,
        strategy: `${message.tone} tone focused message`,
        subject: message.subject,
        preview: message.subject,
        headline: message.name,
        body: message.subject,
        cta: 'Shop Now',
        offer: 'SAVE15 — 15% off',
        productGrid: message.tags.includes('cart') ? 'cart-items' : null
      };
    }).filter((v): v is Variant => v !== null);

    // Add new variants to the list
    setAllVariants(prev => [...prev, ...newVariants]);

    // Add their IDs to active variants
    setActiveVariants(prev => [...prev, ...newVariants.map(v => v.id)]);

    // Close modal and clear selection
    setAddVariantModalOpen(false);
    setSelectedLibraryMessages([]);
  };

  const handleDeleteVariant = (e: React.MouseEvent, variantId: string) => {
    e.stopPropagation();
    setActiveVariants(prev => prev.filter(id => id !== variantId));
  };

  const activeVariantsList = allVariants.filter(v => activeVariants.includes(v.id));
  const selectedVariant = allVariants.find(v => v.id === expandedVariant);

  return (
    <div className="min-h-screen bg-gray-50 flex relative">
      <div className="flex-1 p-8">
        <div className="max-w-4xl">
          <ContentHeader
            variantCount={activeVariants.length}
            conversionRate="23%"
            strategy={contentStrategy}
            onStrategyChange={setContentStrategy}
          />

          <div className="space-y-4">
            {activeVariantsList.map((variant) => (
              <VariantCard
                key={variant.id}
                variant={variant}
                isExpanded={expandedVariant === variant.id}
                onClick={() => handleVariantClick(variant.id)}
                onDelete={(e) => handleDeleteVariant(e, variant.id)}
              />
            ))}

            <button
              onClick={() => setAddVariantModalOpen(true)}
              className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-indigo-500 hover:bg-indigo-50 transition-colors group"
            >
              <div className="flex items-center justify-center gap-2 text-gray-600 group-hover:text-indigo-600">
                <Plus size={20} />
                <span className="font-medium">Add Content Variant</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      <EditDrawer
        isOpen={editDrawerOpen}
        variant={selectedVariant || null}
        livePreviewData={livePreviewData}
        channels={channels}
        activeChannel={activeChannel}
        onClose={handleCloseDrawer}
        onPreviewDataChange={setLivePreviewData}
        onChannelChange={setActiveChannel}
        onSendTest={() => setSendTestModalOpen(true)}
      />

      <AddVariantModal
        isOpen={addVariantModalOpen}
        onClose={() => {
          setAddVariantModalOpen(false);
          setSelectedLibraryMessages([]);
        }}
        messageLibrary={messageLibrary}
        selectedMessages={selectedLibraryMessages}
        onToggleMessage={handleToggleLibraryMessage}
        onAddMessages={handleAddMessages}
      />

      <SendTestModal
        isOpen={sendTestModalOpen}
        onClose={() => setSendTestModalOpen(false)}
      />
    </div>
  );
};

export default ContentSectionDesign;
