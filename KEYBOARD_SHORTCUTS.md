# Keyboard Navigation Shortcuts

This university website includes global keyboard shortcuts for quick navigation between main pages.

## How to Use

Press `Alt` + the first letter of the page name to navigate quickly:

| Shortcut | Destination | Description |
|----------|-------------|-------------|
| `Alt + H` | Home | Navigate to homepage |
| `Alt + A` | Academics | View academic programs and courses |
| `Alt + E` | Events | Browse university events and calendar |
| `Alt + F` | Facilities | Explore campus facilities and amenities |
| `Alt + S` | Student Portal | Access student services and dashboard |
| `Alt + R` | Room Finder | Find and navigate to campus rooms |

## Features

### 🎯 Smart Context Detection
- Shortcuts are automatically disabled when typing in input fields, text areas, or content-editable elements
- Works on all pages throughout the site

### ♿ Accessibility Support
- Screen reader announcements for navigation actions
- WCAG 2.1 AA compliant implementation
- Option to disable shortcuts if they conflict with assistive technology

### 📱 Visual Indicators
- Desktop navigation shows keyboard shortcuts next to menu items
- Mobile menu includes shortcut hints
- Floating notification for first-time visitors
- Comprehensive help modal accessible via keyboard button in navbar

### ⚙️ User Preferences
- Shortcuts can be toggled on/off in the help modal
- First-time visitor notification can be dismissed permanently
- Settings are persisted in local storage

## Implementation Details

### Components
- `useKeyboardNavigation` hook: Core keyboard event handling
- `KeyboardShortcutsProvider`: Global context and help modal
- `KeyboardShortcutsNotification`: First-time visitor onboarding
- `KeyboardShortcutsDemo`: Homepage showcase component

### Technical Features
- Uses `Alt` key modifier to avoid conflicts with browser shortcuts
- Event capture and proper cleanup
- TypeScript support with full type safety
- Zero dependencies beyond React and Next.js

## Browser Compatibility

Works in all modern browsers that support:
- React 18+
- Next.js 14+
- Modern ES6+ features
- CSS Grid and Flexbox

## Accessibility Notes

The keyboard shortcuts system is designed to enhance accessibility:
- Uses semantic HTML and proper ARIA labels
- Provides screen reader announcements
- Respects `prefers-reduced-motion` settings
- Can be completely disabled if needed
- Follows WAI-ARIA keyboard interaction patterns

## Usage Examples

1. **Quick Navigation**: Press `Alt + E` from any page to jump to Events
2. **Help Access**: Click the keyboard icon in the navbar or press the help button in mobile menu
3. **Toggle Shortcuts**: Open help modal and use the toggle switch to enable/disable

The system is designed to be intuitive and non-intrusive while providing power users with efficient navigation options.