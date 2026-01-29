# Content Variant Design System

A React TypeScript application for managing content variants with AI-optimized selection.

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── index.ts         # Barrel export for clean imports
│   ├── ContentSectionDesign.tsx    # Main container component
│   ├── ContentHeader.tsx           # Header with stats and settings
│   ├── VariantCard.tsx             # Individual variant card
│   ├── EditDrawer.tsx              # Slide-out editor panel
│   ├── AddVariantModal.tsx         # Modal for adding variants
│   ├── SendTestModal.tsx           # Modal for sending test messages
│   ├── MessageLibraryItem.tsx      # Library message card
│   ├── MessagePreview.tsx          # Live message preview
│   └── ChannelSelector.tsx         # Channel tabs selector
├── types/               # TypeScript type definitions
│   └── index.ts         # Shared interfaces and types
├── data/                # Static data and constants
│   └── constants.ts     # Variants, channels, message library
├── App.tsx              # Root application component
├── main.tsx             # Application entry point
└── index.css            # Global styles (Tailwind)
```

## Component Architecture

### Container Components
- **ContentSectionDesign**: Main container managing state and orchestrating child components
- **EditDrawer**: Complex component with form and preview pane

### Presentational Components
- **ContentHeader**: Displays stats, promotion settings, and selection mode
- **VariantCard**: Displays variant summary with performance metrics
- **MessagePreview**: Renders live preview of message content
- **ChannelSelector**: Tab selector for different channels
- **MessageLibraryItem**: Selectable library item with performance data

### Modal Components
- **AddVariantModal**: Full-screen modal with library selection
- **SendTestModal**: Simple modal for test message configuration

## Key Features

- **Component Composition**: Small, focused components with single responsibilities
- **Type Safety**: Full TypeScript coverage with shared type definitions
- **Separation of Concerns**: Data, types, and UI are cleanly separated
- **Prop Drilling**: Explicit prop passing for clear data flow
- **Barrel Exports**: Clean imports via index files

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Technology Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Icon library

## Development Patterns

### Component Props
All components use explicit TypeScript interfaces for props with clear naming conventions:
```typescript
interface ComponentNameProps {
  data: DataType;
  onAction: () => void;
}
```

### State Management
State is managed at the appropriate level:
- Global state in `ContentSectionDesign`
- Local UI state in individual components
- Callback props for state updates

### File Naming
- Components: PascalCase (e.g., `VariantCard.tsx`)
- Types: index.ts in types folder
- Data: camelCase (e.g., `constants.ts`)

## Best Practices

1. **Single Responsibility**: Each component does one thing well
2. **Composability**: Components can be easily combined
3. **Reusability**: Components work in different contexts
4. **Type Safety**: All props and state are typed
5. **Readability**: Clear naming and structure
