## 19. Appendix: Key Terms (Content Section)

**Content Strategy:** Natural language description of overall messaging approach for the Experience

**Content Variant:** A distinct message with its own headline, body, CTA, and configuration. Multiple variants can exist within one Experience.

**Selection Mode:** Determines how the system chooses which variant to send:
- **AI-optimized:** System selects best variant per customer based on performance
- **Weighted:** Manual percentage distribution across variants
- **Sequential:** Variants send in order across follow-up messages

**Channel Adaptation:** Automatic transformation of content for different channels (email, SMS, push, web) based on format constraints

**Channel Override:** Custom copy provided for a specific channel instead of using auto-adaptation

**Default Promotion:** Promotion applied to all variants unless overridden at variant level

**Offer Override:** Variant-specific promotion that replaces the default promotion for that variant only

**Presentation Style:** Visual layout/template that determines how content renders (e.g., "Standard Cart," "Minimal")

**Products Selection:** Determines which products appear in message (cart items, cart + recommendations, or custom)

**Synthetic Persona:** Fictional customer profile used for previewing how real customers would experience the message

**Top Performer:** Variant with highest conversion rate (statistically significant) compared to other variants

**Owned Channel:** Channel where Wunderkind renders and sends the message (e.g., Email via our system)

**Handoff Channel:** Channel where we provide content to partner system that renders/sends (e.g., Web via Bloomreach)

**Performance Metrics:** Historical data showing how variant performed (sent count, open rate, click rate, conversion rate)

**Truncation:** Automatic shortening of copy to fit channel character limits (e.g., SMS 160 chars)# Content Section Prototype - Product Requirements Document

## Document Purpose
This PRD defines the requirements for the **Content Section** prototype of Infinite Experiences. This is focused specifically on the content authoring and variant management portion of the Experience flow. Use this to validate that the current prototype meets specifications **without making changes**. This is a reference document, not a change request.

## Scope
This prototype covers **only the Content Section** of the Experience document, including:
- Content strategy definition
- Variant creation and management
- Channel adaptation and preview
- Appearance/presentation selection
- Integration touchpoints with other sections (Trigger context, Delivery context)

---

## 1. Core Concept: Content as Strategy

### 1.1 Mental Model
Content authoring is about **what you want to say and how you want it to feel**—not configuring channel-specific executions. The marketer provides:
- Message strategy (angle, tone, intent)
- Copy (headline, body, CTA)  
- Product selection logic
- Offer choice
- Appearance preference

The system handles:
- Channel adaptation (email, SMS, push, web formatting)
- Format constraints (SMS length limits, push character limits)
- Product rendering per channel
- Offer code insertion
- Template binding or payload generation

### 1.2 Key Principle
**Write once, adapt everywhere.** Marketers describe what to communicate once; the system intelligently adapts it across channels.

---

## 2. Content Section Structure

### 2.1 Visual Hierarchy (Required)
The Content section must display in this order:

**Top Level:**
1. **Strategy Field** (Natural language description)
2. **Selection Mode Toggle** (How variants are chosen)
3. **Default Promotion** (Referenced, not authored here)
4. **Variants Section** (Expandable list)

### 2.2 Section States

**Read Mode (Collapsed):**
```
┌─────────────────────────────────────────────────────────────────┐
│ 📄 Content                                     Variants: 3       │
│                                                         ↗ 23%    │
├─────────────────────────────────────────────────────────────────┤
│ We send personalized messages across multiple channels to bring │
│ customers back. AI automatically selects the best-performing    │
│ content for each individual.                                    │
│                                                                  │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ Urgency Message                              Top performer   │ │
│ │ ✉ 📱 🔔                                      8.2K sent        │ │
│ │ Conversion: +23%  Open rate: 68%                            │ │
│ │                                                              │ │
│ │ "Your cart is waiting—items are selling fast"               │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                  │
│ [Additional variant cards...]                                   │
│                                                                  │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ 🎁 SAVE15 — 15% off                           2.1K uses      │ │
│ │    Default promotion                          $31K revenue   │ │
│ └─────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

**Edit Mode (Expanded):**
```
┌─────────────────────────────────────────────────────────────────┐
│ 📄 Content                                                       │
├─────────────────────────────────────────────────────────────────┤
│ Strategy                                                         │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ Send personalized messages emphasizing urgency and product  │ │
│ │ value. Test different angles to optimize conversion.        │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                  │
│ Selection mode                                                   │
│ ◉ AI-optimized (system selects best for each customer)         │
│ ○ Weighted (set percentage allocation)                          │
│ ○ Sequential (send in order across touchpoints)                 │
│                                                                  │
│ ──────────────────────────────────────────────────────────────  │
│                                                                  │
│ [Expanded variant cards with full editing capabilities...]      │
│                                                                  │
│ + Add variant                                                    │
└─────────────────────────────────────────────────────────────────┘
```

---

## 3. Variant Card Requirements

### 3.1 Collapsed Variant Card (Read Mode)
Must display:
- **Name** (prominent, editable inline)
- **Channel icons** (✉ 📱 🔔 🌐) showing where this variant is active
- **Performance metrics** (sent count, conversion rate, open rate)
- **Badge** if top performer
- **Preview text** (truncated headline or key message)
- **Expand/collapse control**

### 3.2 Expanded Variant Card (Edit Mode)
Must contain these sections in order:

**1. Variant Header**
- Name field (editable)
- Delete button (🗑)
- Top performer badge (if applicable)

**2. Strategy Field**
```
Strategy
┌─────────────────────────────────────────────────────────────┐
│ Create time pressure. Emphasize low stock and limited-time │
│ availability. Direct, action-oriented tone.                 │
└─────────────────────────────────────────────────────────────┘
```
Natural language description of this variant's messaging approach.

**3. Copy Section**
Must include these fields:
- **Headline** (text input, primary message)
- **Body** (textarea, supporting message)  
- **Call to Action** (text input, button text)

**4. Products Section**
Radio button selection:
- ◉ Cart items (what they abandoned)
- ○ Cart items + recommendations
- ○ Custom selection

**5. Offer Section**
Radio button selection:
- ◉ Use experience default (shows promotion name and details)
- ○ Override for this variant: [Dropdown selector]

**6. Appearance Section**
Visual selector for presentation styles:
```
┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│             │ │             │ │             │
│  Standard   │ │   Minimal   │ │  Product    │
│    Cart     │ │             │ │   Focused   │
│             │ │             │ │             │
└─────────────┘ └─────────────┘ └─────────────┘
      ◉               ○               ○
```
Plus option: "Or use custom template: [Select from Studio...]"

**7. Channel Preview**
Tab-based preview system (details in Section 4)

### 3.3 Variant Interactions
- Click collapsed card → expands
- Click expanded card header → collapses  
- Edit any field → auto-saves (or shows save/cancel)
- Delete variant → confirmation dialog
- Drag handle (⋮⋮) for reordering (if sequential mode)

---

## 4. Channel Preview System

### 4.1 Preview Panel Location
**Right rail** when variant is expanded in edit mode. Must remain visible while editing copy fields.

### 4.2 Channel Tab Switcher
```
[ ✉ Email ● ] [ 📱 SMS ] [ 🔔 Push ] [ 🌐 Web ]
```
- Active channel highlighted (●)
- Inactive channels clickable to switch
- Only shows channels enabled in Delivery section

### 4.3 Channel-Specific Preview Requirements

#### Email Preview (Owned Channel)
```
┌─────────────────────────────────────────────────────────────────┐
│ ✉ Email via Klaviyo                                             │
├─────────────────────────────────────────────────────────────────┤
│ Subject                                                          │
│ Your cart is waiting—items are selling fast                     │
│                                                                  │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │                                                              │ │
│ │ [Product Image]                                              │ │
│ │                                                              │ │
│ │ Complete your purchase before these items sell out. Your    │ │
│ │ favorites are in high demand right now.                     │ │
│ │                                                              │ │
│ │ ┌───────────────────────────────────────────────┐          │ │
│ │ │ SAVE15 — 15% off                              │          │ │
│ │ └───────────────────────────────────────────────┘          │ │
│ │ ┌───────────────────────────────────────────────┐          │ │
│ │ │ Complete Your Order                            │          │ │
│ │ └───────────────────────────────────────────────┘          │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                  │
│ 8.2K sent  68% open rate  +23% conversion                       │
└─────────────────────────────────────────────────────────────────┘
```

Must show:
- Channel and integration name (e.g., "Email via Klaviyo")
- Subject line (derived from headline)
- Rendered preview with:
  - Product images (placeholder or actual if available)
  - Full body text
  - Offer display (if applicable)
  - CTA button
- Performance metrics (if available)

#### SMS Preview (Adapted Channel)
```
┌─────────────────────────────────────────────────────────────────┐
│ 📱 SMS via Attentive                                             │
├─────────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ Your cart is waiting—items selling fast! Complete your     │ │
│ │ order: [link] Use code SAVE15 for 15% off                  │ │
│ │                                             142 chars       │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                  │
│ ⚠ Body copy was shortened to fit SMS limits                     │
│                                                                  │
│ [ ✎ Customize SMS version ]                                     │
│                                                                  │
│ 2.1K sent  45% open rate  +19% conversion                       │
└─────────────────────────────────────────────────────────────────┘
```

Must show:
- Channel and integration name
- Adapted message in message bubble
- Character count
- Truncation warning (if applicable)
- Option to customize (override auto-adaptation)
- Performance metrics

#### Push Preview
```
┌─────────────────────────────────────────────────────────────────┐
│ 🔔 Push Notification                                             │
├─────────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ 🛒 Your Brand                                    now         │ │
│ │                                                              │ │
│ │ Your cart is waiting—items selling fast                     │ │
│ │                                                              │ │
│ │                                                 Slide →      │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                  │
│ Headline only (body text not used in push)        48 chars      │
│                                                                  │
│ 1.5K sent  32% open rate  +15% conversion                       │
└─────────────────────────────────────────────────────────────────┘
```

Must show:
- Mock notification UI
- Headline only (body/CTA not rendered)
- Character count
- Note about what's not used
- Performance metrics

#### Web Preview (Handoff Channel)
```
┌─────────────────────────────────────────────────────────────────┐
│ 🌐 Web via Bloomreach                                            │
├─────────────────────────────────────────────────────────────────┤
│ Content sent to Bloomreach:                                      │
│                                                                  │
│ Headline                                                         │
│ "Your cart is waiting—items are selling fast"                   │
│                                                                  │
│ Body                                                             │
│ "Complete your purchase before these items sell out..."         │
│                                                                  │
│ Products                                                         │
│ ┌───────┐ ┌───────┐ ┌───────┐                                  │
│ │ Prod1 │ │ Prod2 │ │ Prod3 │                                  │
│ └───────┘ └───────┘ └───────┘                                  │
│                                                                  │
│ Offer                                                            │
│ SAVE15 — 15% off                                                │
│                                                                  │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ ℹ Final appearance depends on your Bloomreach template.    │ │
│ │   We provide content; they control rendering.              │ │
│ └─────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

Must show:
- Channel and integration name
- Structured payload display (not rendered output)
- Content fields being sent
- Info callout explaining handoff behavior
- No performance metrics (tracked externally)

### 4.4 Channel Override Flow
When user clicks "Customize [channel] version":

```
┌─────────────────────────────────────────────────────────────────┐
│ 📱 SMS Customization                                             │
├─────────────────────────────────────────────────────────────────┤
│ ☑ Use custom SMS copy (instead of auto-adaptation)             │
│                                                                  │
│ Message                                                          │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ Your cart misses you! 🛒 Complete your order now and save  │ │
│ │ 20% with code VIP20: [link]                                 │ │
│ │                                             127 chars       │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                  │
│ [ Reset to auto-adaptation ]                                     │
└─────────────────────────────────────────────────────────────────┘
```

Must support:
- Toggle to enable custom copy
- Custom message input field
- Character counter
- Reset option to return to auto-adaptation
- Validation for channel-specific constraints

---

## 5. Selection Mode Configuration

### 5.1 Three Modes Required
Located at top of Content section, below strategy field:

**AI-Optimized (Default)**
```
◉ AI-optimized (system selects best for each customer)
```
- System uses performance data to select variant per customer
- No manual weighting required
- Explains selection in customer preview

**Weighted Distribution**
```
○ Weighted (set percentage allocation)

When selected, shows:
┌─────────────────────────────────────────────────────────────────┐
│ Variant Distribution                                             │
│                                                                  │
│ Urgency Message         [40%]  ▓▓▓▓▓▓▓▓░░░░░░░░░░░░░░           │
│ Product Reminder        [35%]  ▓▓▓▓▓▓▓░░░░░░░░░░░░░░░           │
│ Final Reminder          [25%]  ▓▓▓▓▓░░░░░░░░░░░░░░░░░           │
│                                                                  │
│ Total: 100%  ✓                                                   │
└─────────────────────────────────────────────────────────────────┘
```
- Manual percentage sliders/inputs
- Visual distribution bar
- Validation that total = 100%

**Sequential**
```
○ Sequential (send in order across touchpoints)

When selected, shows:
┌─────────────────────────────────────────────────────────────────┐
│ Send Order                                                       │
│                                                                  │
│ ⋮⋮ 1. Urgency Message        (Initial message)                  │
│ ⋮⋮ 2. Product Reminder        (24h follow-up)                   │
│ ⋮⋮ 3. Final Reminder          (72h follow-up)                   │
│                                                                  │
│ Drag to reorder                                                  │
└─────────────────────────────────────────────────────────────────┘
```
- Numbered list with drag handles
- Context for when each sends (from Delivery section)
- Reorderable via drag and drop

### 5.2 Mode Switching
- Switching modes preserves variants
- Shows confirmation if switching would lose configuration
- Mode selection affects customer preview explanation

---

## 6. Default Promotion Display

### 6.1 Location
Below selection mode, above variants list.

### 6.2 Visual Treatment
```
┌─────────────────────────────────────────────────────────────────┐
│ Default promotion                                                │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ 🎁 SAVE15 — 15% off                            ✎ Change     │ │
│ │    Applied to all variants unless overridden                │ │
│ │    2.1K uses  •  $31K revenue                               │ │
│ └─────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

Must display:
- Promotion icon (🎁)
- Promotion code and description
- "Change" button/link
- Usage note ("Applied to all variants unless overridden")
- Usage stats (if available)

### 6.3 Change Promotion Flow
Clicking "Change" opens promotion picker:
```
┌─────────────────────────────────────────────────────────────────┐
│ Select Default Promotion                                    ✕   │
├─────────────────────────────────────────────────────────────────┤
│ Search promotions...                                             │
│                                                                  │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ ○ SAVE15 — 15% off                          Active         │ │
│ │   Valid until: Feb 28, 2026                2.1K uses       │ │
│ └─────────────────────────────────────────────────────────────┘ │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ ○ VIP20 — 20% off                           Active         │ │
│ │   Valid until: Mar 15, 2026                427 uses        │ │
│ └─────────────────────────────────────────────────────────────┘ │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ ○ FREESHIP — Free shipping                  Active         │ │
│ │   Valid until: Dec 31, 2026                8.3K uses       │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                  │
│ [ Cancel ]  [ Select ]                                           │
└─────────────────────────────────────────────────────────────────┘
```

Promotion picker must:
- Show searchable list of active promotions
- Display promotion details (code, description, validity, usage)
- Use radio buttons for single selection
- Have cancel and confirm actions

---

## 7. Adding Variants

### 7.1 Primary Action
"+ Add variant" button at bottom of variants list.

### 7.2 New Variant Modal/Expansion
Opens either modal or expands inline with blank variant form:

```
┌─────────────────────────────────────────────────────────────────┐
│ New Variant                                                      │
├─────────────────────────────────────────────────────────────────┤
│ Name                                                             │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ [Enter variant name...]                                     │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                  │
│ Strategy (optional but recommended)                              │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ [Describe this variant's messaging approach...]             │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                  │
│ Headline                                                         │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │                                                              │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                  │
│ Body                                                             │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │                                                              │ │
│ │                                                              │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                  │
│ Call to Action                                                   │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │                                                              │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                  │
│ [Products, Offer, Appearance sections with defaults pre-selected] │
│                                                                  │
│ [ Cancel ]  [ Create Variant ]                                   │
└─────────────────────────────────────────────────────────────────┘
```

### 7.3 Smart Defaults for New Variants
- Products: Default to "Cart items"
- Offer: Default to experience default promotion
- Appearance: Default to most recently used style
- All fields blank except defaults

### 7.4 Alternative: AI Suggestion (Stretch)
Secondary action: "Suggest variants" button
- Opens AI generation flow (outside core prototype scope)
- For prototype: Can show as disabled or link to future feature

---

## 8. Right Rail: Content Preview Context

### 8.1 Purpose
When Content section is active (user editing or viewing content), the right rail shows channel-specific previews for a selected persona.

### 8.2 Persona Selector (Top of Rail)
```
┌─────────────────────────────────────────────────────────────────┐
│ Preview                                                     ⊡   │
│ Customer Preview                                                │
├─────────────────────────────────────────────────────────────────┤
│ (Sarah)  (Mike)  (Emily)  (Alex)  + Add                        │
│   🏆      👤      📈      👤                                    │
└─────────────────────────────────────────────────────────────────┘
```

Must support:
- Clickable persona tabs
- Visual indicator for active persona
- "+ Add" for custom synthetic personas
- Persona details (name, segment, key attributes)

### 8.3 Active Variant Context
Shows which variant the selected persona would receive:

```
┌─────────────────────────────────────────────────────────────────┐
│ 🏆 Sarah Chen                                                    │
│ Loyalty VIP • LTV $2,340 • Last purchase 12 days ago           │
│                                                                  │
│ Selected Variant: Urgency Message                               │
│ Why: Top performer for Loyalty segment (+31% conv)              │
│                                                                  │
│ Channel: Email  •  Timing: 6:00 PM                              │
└─────────────────────────────────────────────────────────────────┘
```

### 8.4 Channel Preview (Same as Section 4)
Below persona context, shows full channel preview with tabs as detailed in Section 4.

### 8.5 Edit-Time Behavior
- As user edits copy fields, preview updates in real-time
- As user changes appearance style, preview re-renders
- As user switches channels, preview adapts
- Performance metrics don't update (historical data)

---

## 9. Integration Touchpoints

### 9.1 Context from Other Sections
Content section should display awareness of:

**From Trigger Section:**
```
ℹ️ This experience triggers for: Cart abandoners with $50+ cart value
   Estimated reach: ~8,400 customers/day
```
- Read-only display at top of Content section
- Links to Trigger section if user needs to edit

**From Delivery Section:**
```
Active Channels: ✉ Email  📱 SMS  🔔 Push
```
- Determines which channel tabs appear in preview
- If only email enabled, other tabs disabled/hidden

### 9.2 Context TO Other Sections

**To Scenarios:**
- Scenarios can override promotion per scenario
- Scenarios can override messaging tone
- Scenarios can override content variant weighting
- Content section provides these as baseline defaults

**To Delivery:**
- Number of variants affects sequential mode options
- Content strategy informs timing recommendations (future)

### 9.3 Template Pre-Population
When Experience created from template:
- Strategy field pre-filled with template's content strategy
- 2-3 variants pre-created with template copy
- Default promotion suggested (or empty if none)
- Selection mode set to template's recommended mode
- User can edit any pre-populated content

---

## 10. Validation & Error States

### 10.1 Non-Blocking Validation
**Missing optional fields:**
```
⚠ Consider adding a strategy description to help your team understand this variant's purpose
```

**Performance warnings:**
```
⚠ This variant has no performance data yet. It will enter rotation once you publish.
```

**Character limit warnings:**
```
⚠ Headline is long (87 chars). Will be truncated in SMS and push notifications.
   [ Preview in channels ]
```

### 10.2 Blocking Validation (Publish)
**Missing required content:**
```
🛑 Cannot publish: At least one variant must have headline and body copy
```

**Invalid configuration:**
```
🛑 Cannot publish: Weighted mode requires percentages that total 100% (currently 95%)
```

**Channel not configured:**
```
🛑 SMS channel selected but Attentive integration not configured
   [ Configure in Settings ]
```

### 10.3 Inline Validation Feedback
- Appears below relevant field
- Red text/icon for blocking errors
- Yellow text/icon for warnings
- Suggested actions when available
- Clears when issue resolved

---

## 11. Data Model (Content Section)

### 11.1 Content Entity Structure
```javascript
content: {
  strategy: string,                    // NL description
  selection_mode: 'ai' | 'weighted' | 'sequential',
  default_promotion_id: string | null,
  
  variants: [
    {
      id: string,
      name: string,
      strategy: string | null,         // NL description
      copy: {
        headline: string,
        body: string,
        cta: string
      },
      products: {
        type: 'cart' | 'cart_plus_recs' | 'custom',
        custom_product_ids: string[] | null
      },
      offer: {
        use_default: boolean,
        override_promotion_id: string | null
      },
      appearance: {
        style_id: string,               // Presentation style reference
        custom_template_id: string | null
      },
      channel_overrides: [
        {
          channel: 'email' | 'sms' | 'push' | 'web',
          custom_copy: {
            headline: string | null,
            body: string | null
          }
        }
      ],
      performance: {
        sent_count: number,
        open_rate: number,
        click_rate: number,
        conversion_rate: number
      } | null
    }
  ],
  
  weighted_distribution: {              // Only when selection_mode = 'weighted'
    variant_id: number                   // percentage
  } | null,
  
  sequential_order: string[] | null     // Only when selection_mode = 'sequential'
}
```

### 11.2 State Management
- Content state persists in draft
- Changes auto-save (or manual save/cancel)
- Validation runs on blur and before publish
- Performance data read-only from analytics service

---

## 12. Interaction Patterns

### 12.1 Progressive Disclosure
**Variant cards:**
- Collapsed by default (show summary only)
- Click to expand (show full edit form)
- Click header of expanded card to collapse

**Channel overrides:**
- Hidden by default
- "Customize [channel] version" reveals override form
- "Reset to auto-adaptation" hides override form

**Advanced options:**
- Products selection: Default shown, "Show advanced" for custom
- Appearance: Common styles shown, "Custom template" for Studio Classic

### 12.2 Edit-in-Place
- **Inline name editing:** Click variant name to edit directly
- **Section expansion:** Edit opens within existing card, not modal
- **No page-level save:** Save/cancel at variant level or section level
- **Persistent state:** Unsaved changes preserved on navigation

### 12.3 Drag and Drop
**Sequential mode ordering:**
- Drag handle (⋮⋮) appears on each variant
- Drag to reorder in list
- Order number updates automatically
- Visual feedback during drag (placeholder, elevation)

**Weighted mode distribution:**
- No drag and drop (use sliders/inputs)

### 12.4 Real-Time Preview Updates
- Type in headline → preview updates immediately
- Change appearance style → preview re-renders
- Switch persona → preview updates to that persona's context
- Switch channel tab → preview adapts to channel format

### 12.5 Keyboard Shortcuts (Optional)
- `⌘ + Enter` to save variant
- `Esc` to cancel edit
- `Tab` to move between copy fields
- Arrow keys to navigate between variants (collapsed state)

---

## 13. Performance Display

### 13.1 Variant Performance Metrics
Located in collapsed variant card:
```
Conversion: +23%  Open rate: 68%  Click rate: 41%
8.2K sent
```

Must show:
- **Conversion rate** with comparison indicator (+/- vs baseline)
- **Open rate** (email/SMS)
- **Click rate** (email)
- **Sent count** (total messages delivered)
- Optional: Revenue attributed, if available

### 13.2 Performance Badges
**Top performer:**
- Visual badge on variant card
- Criteria: Highest conversion rate with statistical significance
- Only one variant can be top performer

**Low performance:**
- Warning indicator if significantly below baseline
- Suggests review or replacement

### 13.3 No Performance State
For new variants or insufficient data:
```
Performance: No data yet
This variant will enter rotation once you publish.
```

### 13.4 Selection Mode Performance Context
**AI-Optimized mode:**
- Shows which variant AI is preferring
- Displays selection reasoning in preview

**Weighted mode:**
- Shows actual vs target distribution
- Flags significant deviations

**Sequential mode:**
- Shows performance per position in sequence
- Indicates which message typically converts

---

## 14. Responsive Behavior

### 14.1 Desktop Layout (Primary)
```
┌────────────────────────────────────────┬──────────────────────┐
│                                        │                      │
│  Content Section                       │  Preview Panel       │
│  (Main area, scrollable)               │  (Right rail, fixed) │
│                                        │                      │
│  - Strategy field                      │  - Persona selector  │
│  - Selection mode                      │  - Variant context   │
│  - Default promotion                   │  - Channel preview   │
│  - Variants list                       │                      │
│    - Variant 1 (expanded)              │                      │
│      - Edit form                       │                      │
│      - Copy fields                     │                      │
│      - Products, Offer, Appearance     │                      │
│    - Variant 2 (collapsed)             │                      │
│    - Variant 3 (collapsed)             │                      │
│  - Add variant button                  │                      │
│                                        │                      │
└────────────────────────────────────────┴──────────────────────┘
```

### 14.2 Tablet/Mobile Considerations (Out of Q1 Scope)
For prototype validation:
- Assume desktop/laptop viewport (1280px+ width)
- Right rail can collapse to overlay on smaller screens (future)
- Touch interactions for drag-and-drop not required
- Mobile-first optimization is post-Q1

### 14.3 Minimum Viewport Width
- Target: 1280px minimum
- Optimal: 1440px - 1920px
- Right rail minimum: 400px
- Main content minimum: 600px

---

## 15. Out of Scope for Content Prototype

### 15.1 Features NOT in Content Section Prototype
**From other sections:**
- Trigger definition and interpretation
- Delivery channel configuration
- Scenarios and personalization
- Experience-level settings (name, status, publish)

**Advanced content features (Future):**
- AI content generation (that's Studio's job, not Experience authoring)
- Active AI suggestions ("Try this headline...")
- A/B test configuration at variant level
- Product recommendation algorithms
- Dynamic content tokens beyond basics

### 15.2 Channel Limitations (Q1)
**Supported in prototype:**
- Email (owned + handoff)
- SMS (adaptation preview)
- Push (adaptation preview)
- Web (handoff payload)

**Not in Q1:**
- In-app messages
- WhatsApp
- Direct mail
- Social channels

### 15.3 Integration Limitations
**Simulated in prototype:**
- Promotion picker (can show static list)
- Presentation style library (can show 3-5 options)
- Performance metrics (can use mock data)
- Persona data (synthetic only)

**Not functional in prototype:**
- Real promotion API integration
- Studio Classic template selector (can link/simulate)
- Live performance data pipeline
- Real customer data lookup

### 15.4 Polish & Edge Cases (Post-Prototype)
- Undo/redo
- Duplicate variant
- Import variant from another Experience
- Version comparison
- Bulk variant operations
- Advanced keyboard navigation
- Accessibility features (WCAG compliance)
- Error recovery flows
- Empty states for all conditions

---

## 16. Technical Constraints

### 16.1 Browser Storage
**CRITICAL:** Do NOT use localStorage or sessionStorage
- Use React state (useState, useReducer) only
- All data in memory during session
- For persistence demo: Use window.storage API only (if available)

### 16.2 Dependencies (React Artifacts)
Available libraries:
- React (hooks: useState, useEffect, useReducer, etc.)
- lucide-react@0.263.1 (for icons)
- recharts (if needed for performance visualizations)
- lodash (for utilities)

**NOT available:**
- Three.js (not needed for content section)
- Custom npm packages
- External CSS frameworks beyond Tailwind

### 16.3 Styling
- Tailwind utility classes ONLY
- No custom CSS compilation
- Use only pre-defined Tailwind classes
- No inline styles except dynamic values (e.g., percentages)

### 16.4 Component Patterns
**Recommended structure:**
```jsx
<ContentSection>
  <ContentStrategy />
  <SelectionMode />
  <DefaultPromotion />
  <VariantsList>
    <VariantCard />
    <VariantCard expanded>
      <VariantForm>
        <CopyFields />
        <ProductsSelector />
        <OfferSelector />
        <AppearanceSelector />
        <ChannelPreview />
      </VariantForm>
    </VariantCard>
  </VariantsList>
  <AddVariantButton />
</ContentSection>

<PreviewPanel>
  <PersonaSelector />
  <VariantContext />
  <ChannelTabs />
  <ChannelPreviewRenderer />
</PreviewPanel>
```

### 16.5 Data Flow
- Parent component holds content state
- Pass handlers down for updates
- Preview panel receives read-only props
- No prop drilling beyond 2 levels (use context if needed)
- Controlled components for all form inputs

---

## 17. Validation Checklist

Use this checklist to verify Content Section prototype compliance:

### Visual Structure
- [ ] Strategy field at top (textarea, natural language)
- [ ] Selection mode toggle (3 options: AI, weighted, sequential)
- [ ] Default promotion display with change button
- [ ] Variants list with clear visual hierarchy
- [ ] "+ Add variant" button at bottom

### Variant Cards (Collapsed State)
- [ ] Name displayed prominently
- [ ] Channel icons showing where variant is used
- [ ] Performance metrics visible (sent, open, conversion)
- [ ] Top performer badge (if applicable)
- [ ] Preview text snippet of headline
- [ ] Click to expand functionality

### Variant Cards (Expanded State)
- [ ] All collapsed content remains visible in header
- [ ] Name editable inline
- [ ] Delete button accessible
- [ ] Strategy field (NL description)
- [ ] Copy fields: Headline, Body, CTA (all text inputs)
- [ ] Products selector (radio buttons)
- [ ] Offer selector (use default or override)
- [ ] Appearance selector (visual style picker)
- [ ] Save/Cancel actions (or auto-save indicator)

### Selection Mode Behaviors
- [ ] AI-optimized: No configuration needed
- [ ] Weighted: Shows distribution sliders, validates total = 100%
- [ ] Sequential: Shows ordered list with drag handles

### Channel Preview (Right Rail)
- [ ] Persona selector at top with tabs
- [ ] Variant context (which variant, why selected)
- [ ] Channel tabs (Email, SMS, Push, Web)
- [ ] Active channel highlighted
- [ ] Email preview: Full rendered message
- [ ] SMS preview: Adapted text with character count + truncation warning
- [ ] Push preview: Headline only with mobile notification UI
- [ ] Web preview: Payload structure with handoff note
- [ ] Performance metrics in each channel preview (if available)
- [ ] "Customize [channel]" option appears per channel

### Channel Override Flow
- [ ] Clicking "Customize SMS" reveals override form
- [ ] Toggle to enable custom copy
- [ ] Custom message field with character counter
- [ ] "Reset to auto-adaptation" button
- [ ] Validation for channel constraints

### Default Promotion
- [ ] Promotion card shows name, description
- [ ] Usage stats displayed (uses, revenue)
- [ ] "Change" action opens promotion picker
- [ ] Promotion picker: searchable list, radio selection, cancel/confirm
- [ ] Selected promotion updates in display

### Adding Variants
- [ ] "+ Add variant" button visible and accessible
- [ ] Clicking opens new variant form (modal or inline)
- [ ] All fields blank except smart defaults
- [ ] Products defaults to "Cart items"
- [ ] Offer defaults to experience default
- [ ] Appearance defaults to most recent or first style
- [ ] Create/Cancel actions

### Validation Feedback
- [ ] Non-blocking warnings shown with ⚠ icon
- [ ] Blocking errors shown with 🛑 icon
- [ ] Inline messages below relevant fields
- [ ] Suggested actions when available
- [ ] Validation clears when issue resolved

### Interactions
- [ ] Click variant name to edit inline
- [ ] Drag handles (⋮⋮) functional in sequential mode
- [ ] Expanding one variant doesn't collapse others
- [ ] Preview updates in real-time as copy changes
- [ ] Switching appearance style re-renders preview
- [ ] Switching persona updates preview context
- [ ] Switching channel tabs shows adapted version

### Performance Display
- [ ] Metrics shown in collapsed variant cards
- [ ] Comparison indicators (+/- vs baseline)
- [ ] Top performer badge on highest converting variant
- [ ] "No data yet" state for new variants
- [ ] Performance context in preview panel

### Integration Context
- [ ] Info display showing trigger context (read-only)
- [ ] Active channels list awareness (affects preview tabs)
- [ ] Template pre-population if created from template

### Responsive Layout
- [ ] Two-column layout: Content (left) + Preview (right)
- [ ] Preview panel fixed/sticky during scroll
- [ ] Minimum 1280px viewport assumption
- [ ] Right rail minimum 400px width
- [ ] Content area scrollable

### Technical Compliance
- [ ] No localStorage or sessionStorage used
- [ ] React state management (useState/useReducer)
- [ ] Tailwind utility classes only
- [ ] No custom CSS
- [ ] Lucide-react icons used
- [ ] Controlled inputs for all form fields
- [ ] Proper key props on lists
- [ ] No prop drilling beyond 2 levels

---

## 18. Success Criteria

The Content Section prototype successfully demonstrates the UX approach if:

### Core Mental Model
1. **Content feels strategic, not mechanical**
   - Strategy fields invite natural language description
   - Copy fields feel like writing, not form-filling
   - Appearance selection is visual, not technical

2. **Channel adaptation is invisible but inspectable**
   - Marketer writes once
   - Preview shows automatic adaptation per channel
   - Overrides available but clearly optional

3. **Variants feel like variations, not campaigns**
   - Easy to add multiple approaches
   - Clear performance comparison between variants
   - Selection mode determines how they're used together

### Information Hierarchy
4. **Most important content is most prominent**
   - Strategy and selection mode at top (set the context)
   - Variants dominate visual space (primary work area)
   - Promotion and appearance accessible but secondary

5. **Collapsed cards show what matters**
   - Name, performance, channel coverage
   - Just enough to scan and compare
   - Expand when you need to edit

### Preview Experience
6. **Preview builds confidence**
   - See exactly what a customer receives
   - Understand why AI made selections
   - Trust before publishing

7. **Preview is contextual and helpful**
   - Shows persona-specific rendering
   - Adapts to all active channels
   - Updates in real-time as you edit

### Interaction Quality
8. **Editing feels natural and efficient**
   - Edit-in-place (no modal hell)
   - Real-time preview feedback
   - Auto-save or clear save/cancel states

9. **Navigation is intuitive**
   - Clear visual hierarchy
   - Progressive disclosure for advanced features
   - Can't get lost or confused

### Technical Polish
10. **No technical debt indicators**
    - Smooth interactions (no jank)
    - Proper loading states
    - Error handling that guides
    - Validation that helps, not blocks
