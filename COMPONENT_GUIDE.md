# Component Guide

## Component Hierarchy

```
App
└── ContentSectionDesign (Container)
    ├── ContentHeader
    │   └── Settings & Stats Display
    │
    ├── VariantCard (multiple)
    │   └── Variant Summary & Metrics
    │
    ├── EditDrawer (conditional)
    │   ├── Edit Form
    │   └── Preview Section
    │       ├── ChannelSelector
    │       └── MessagePreview
    │
    ├── AddVariantModal (conditional)
    │   └── MessageLibraryItem (multiple)
    │
    └── SendTestModal (conditional)
```

## Component Details

### ContentSectionDesign
**Purpose**: Main container managing all state and user interactions

**State**:
- `expandedVariant`: Currently selected variant ID
- `activeChannel`: Selected channel for preview
- `editDrawerOpen`: Edit drawer visibility
- `addVariantModalOpen`: Add variant modal visibility
- `sendTestModalOpen`: Send test modal visibility
- `activeVariants`: Array of active variant IDs
- `selectedLibraryMessages`: Selected messages from library
- `livePreviewData`: Current preview data

**Props**: None (root component)

---

### ContentHeader
**Purpose**: Display header with stats and configuration options

**Props**:
```typescript
{
  variantCount: number;      // Number of active variants
  conversionRate: string;    // Overall conversion rate
}
```

**Features**:
- Displays variant count and conversion metrics
- Shows default promotion settings
- Selection mode toggle (AI-optimized vs Sequential)

---

### VariantCard
**Purpose**: Display a single variant with performance metrics

**Props**:
```typescript
{
  variant: Variant;           // Variant data
  isExpanded: boolean;        // Whether this variant is selected
  onClick: () => void;        // Click handler
  onDelete: (e: MouseEvent) => void;  // Delete handler
}
```

**Features**:
- Drag handle for reordering
- Performance metrics display
- Badge for top performers
- Delete button

---

### EditDrawer
**Purpose**: Slide-out panel for editing variant content with live preview

**Props**:
```typescript
{
  isOpen: boolean;                  // Drawer visibility
  variant: Variant | null;          // Selected variant
  livePreviewData: LivePreviewData; // Current preview state
  channels: Channel[];              // Available channels
  activeChannel: string;            // Selected channel
  onClose: () => void;              // Close handler
  onPreviewDataChange: (data: LivePreviewData) => void;
  onChannelChange: (channelId: string) => void;
  onSendTest: () => void;           // Send test handler
}
```

**Features**:
- Split view: editor on left, preview on right
- Real-time preview updates
- Channel switching
- Product grid toggle
- Send test button

---

### ChannelSelector
**Purpose**: Tab selector for switching between channels

**Props**:
```typescript
{
  channels: Channel[];              // Available channels
  activeChannel: string;            // Selected channel ID
  onChannelChange: (channelId: string) => void;
}
```

**Features**:
- Icon + label tabs
- Disabled state for inactive channels
- Active state highlighting

---

### MessagePreview
**Purpose**: Render live preview of message content

**Props**:
```typescript
{
  data: LivePreviewData;  // Content to preview
}
```

**Features**:
- Subject and preview text display
- Visual message layout
- Conditional product grid
- Offer badge
- CTA button

---

### MessageLibraryItem
**Purpose**: Selectable item in message library

**Props**:
```typescript
{
  message: MessageLibraryItem;  // Message data
  isSelected: boolean;          // Selection state
  onToggle: () => void;         // Toggle selection
}
```

**Features**:
- Icon display
- Tag pills
- Performance metrics
- Selection checkbox
- Badge display (trending, etc.)

---

### AddVariantModal
**Purpose**: Modal for selecting messages from library

**Props**:
```typescript
{
  isOpen: boolean;
  onClose: () => void;
  messageLibrary: MessageLibraryItem[];
  selectedMessages: string[];
  onToggleMessage: (messageId: string) => void;
  onAddMessages: () => void;
}
```

**Features**:
- Full-screen modal
- Search input
- Scrollable message list
- Multi-select support
- Selection counter

---

### SendTestModal
**Purpose**: Simple modal for sending test messages

**Props**:
```typescript
{
  isOpen: boolean;
  onClose: () => void;
}
```

**Features**:
- Email input
- Customer selector
- Cancel/Send actions

---

## Data Flow

### Opening Edit Drawer
```
User clicks VariantCard
  → ContentSectionDesign.handleVariantClick()
  → Updates expandedVariant, livePreviewData
  → Opens EditDrawer
  → EditDrawer renders with variant data
```

### Editing Content
```
User types in EditDrawer input
  → EditDrawer.updateField()
  → Calls onPreviewDataChange()
  → Updates livePreviewData in ContentSectionDesign
  → MessagePreview re-renders with new data
```

### Adding Variants
```
User clicks "Add Content Variant"
  → Opens AddVariantModal
  → User selects messages
  → Updates selectedLibraryMessages
  → User clicks "Add Messages"
  → handleAddMessages() processes selection
  → Modal closes
```

## Extending the Application

### Adding a New Component

1. Create component file in `src/components/`
2. Define props interface
3. Export from `src/components/index.ts`
4. Import and use in parent component

### Adding New Types

1. Add interface to `src/types/index.ts`
2. Import where needed
3. Use for props and state

### Adding New Data

1. Add to `src/data/constants.ts`
2. Import in component
3. Use as needed

## Common Patterns

### Conditional Rendering
```typescript
{isOpen && <Component />}
{data ? <Component data={data} /> : null}
```

### Event Handlers
```typescript
const handleAction = () => {
  // Do something
};

const handleActionWithParam = (id: string) => {
  // Do something with id
};
```

### State Updates
```typescript
setState(newValue);
setState(prev => [...prev, newItem]);
setState(prev => ({ ...prev, field: newValue }));
```
