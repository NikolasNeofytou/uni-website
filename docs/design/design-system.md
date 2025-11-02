# Design System Documentation

## 🎨 Visual Identity

### University Brand Colors

#### Primary Color Palette
```css
/* Blue Gradient - Primary Brand Colors */
--blue-50: #eff6ff;    /* Light background tints */
--blue-100: #dbeafe;   /* Subtle backgrounds */
--blue-200: #bfdbfe;   /* Disabled states */
--blue-300: #93c5fd;   /* Borders and separators */
--blue-400: #60a5fa;   /* Secondary elements */
--blue-500: #3b82f6;   /* Primary buttons and links */
--blue-600: #2563eb;   /* Primary hover states */
--blue-700: #1d4ed8;   /* Active states */
--blue-800: #1e40af;   /* Dark mode primary */
--blue-900: #1e3a8a;   /* Headers and emphasis */
```

#### Accent Color Palette
```css
/* Gold/Yellow - Accent and Highlight Colors */
--yellow-50: #fefce8;   /* Light accent backgrounds */
--yellow-100: #fef3c7;  /* Subtle accent elements */
--yellow-200: #fde68a;  /* Highlight borders */
--yellow-300: #fcd34d;  /* Warning states */
--yellow-400: #fbbf24;  /* Attention elements */
--yellow-500: #f59e0b;  /* Accent buttons */
--yellow-600: #d97706;  /* Accent hover states */
--yellow-700: #b45309;  /* Active accent states */
--yellow-800: #92400e;  /* Dark accent elements */
--yellow-900: #713f12;  /* Strong accent text */
```

#### Neutral Color Palette
```css
/* Gray Scale - Text and UI Elements */
--gray-50: #f9fafb;    /* Page backgrounds */
--gray-100: #f3f4f6;   /* Card backgrounds */
--gray-200: #e5e7eb;   /* Subtle borders */
--gray-300: #d1d5db;   /* Default borders */
--gray-400: #9ca3af;   /* Placeholder text */
--gray-500: #6b7280;   /* Secondary text */
--gray-600: #4b5563;   /* Primary text */
--gray-700: #374151;   /* Headings */
--gray-800: #1f2937;   /* Strong headings */
--gray-900: #111827;   /* Maximum contrast text */
```

#### Semantic Colors
```css
/* Status and Feedback Colors */
--success: #10b981;    /* Success states and confirmations */
--warning: #f59e0b;    /* Warning states and alerts */
--error: #ef4444;      /* Error states and destructive actions */
--info: #3b82f6;       /* Informational messages */
```

### Color Usage Guidelines

#### Primary Applications
- **Headers and Navigation**: Blue 900 (#1e3a8a)
- **Primary Buttons**: Blue 600 (#2563eb) with Blue 700 hover
- **Links**: Blue 600 (#2563eb) with Blue 500 visited
- **Accent Elements**: Yellow 500 (#f59e0b) for highlights

#### Background Combinations
```css
/* Light Theme */
.bg-primary { background: #f9fafb; color: #111827; }
.bg-card { background: #ffffff; color: #374151; }
.bg-accent { background: #eff6ff; color: #1e3a8a; }

/* Dark Theme (Future) */
.dark .bg-primary { background: #111827; color: #f9fafb; }
.dark .bg-card { background: #1f2937; color: #e5e7eb; }
```

---

## 🔤 Typography System

### Font Family
```css
/* Primary Font Stack */
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;

/* Fallback Stack */
font-family: system-ui, -apple-system, sans-serif;
```

### Font Scale
```css
/* Heading Sizes */
.text-6xl { font-size: 3.75rem; line-height: 1; }      /* 60px - Hero headlines */
.text-5xl { font-size: 3rem; line-height: 1; }        /* 48px - Page titles */
.text-4xl { font-size: 2.25rem; line-height: 2.5rem; } /* 36px - Section headers */
.text-3xl { font-size: 1.875rem; line-height: 2.25rem; } /* 30px - Subsection headers */
.text-2xl { font-size: 1.5rem; line-height: 2rem; }   /* 24px - Card titles */
.text-xl { font-size: 1.25rem; line-height: 1.75rem; } /* 20px - Large text */

/* Body Text Sizes */
.text-lg { font-size: 1.125rem; line-height: 1.75rem; } /* 18px - Large body */
.text-base { font-size: 1rem; line-height: 1.5rem; }   /* 16px - Default body */
.text-sm { font-size: 0.875rem; line-height: 1.25rem; } /* 14px - Small text */
.text-xs { font-size: 0.75rem; line-height: 1rem; }    /* 12px - Labels/captions */
```

### Font Weights
```css
.font-thin { font-weight: 100; }       /* Decorative use only */
.font-light { font-weight: 300; }      /* Light emphasis */
.font-normal { font-weight: 400; }     /* Body text default */
.font-medium { font-weight: 500; }     /* Subtle emphasis */
.font-semibold { font-weight: 600; }   /* UI elements */
.font-bold { font-weight: 700; }       /* Headers */
.font-extrabold { font-weight: 800; }  /* Strong headers */
.font-black { font-weight: 900; }      /* Display text */
```

### Typography Hierarchy
```css
/* H1 - Page Titles */
h1 {
  @apply text-4xl md:text-5xl font-bold text-gray-900 leading-tight;
}

/* H2 - Section Headers */
h2 {
  @apply text-3xl md:text-4xl font-semibold text-gray-800 leading-snug;
}

/* H3 - Subsection Headers */
h3 {
  @apply text-2xl md:text-3xl font-semibold text-gray-700 leading-normal;
}

/* H4 - Component Headers */
h4 {
  @apply text-xl md:text-2xl font-medium text-gray-700;
}

/* Body Text */
p {
  @apply text-base text-gray-600 leading-relaxed;
}

/* Small Text */
small {
  @apply text-sm text-gray-500;
}
```

---

## 📐 Spacing System

### Base Spacing Scale
```css
/* Tailwind CSS Spacing Units (rem-based) */
.p-1 { padding: 0.25rem; }    /* 4px */
.p-2 { padding: 0.5rem; }     /* 8px */
.p-3 { padding: 0.75rem; }    /* 12px */
.p-4 { padding: 1rem; }       /* 16px */
.p-5 { padding: 1.25rem; }    /* 20px */
.p-6 { padding: 1.5rem; }     /* 24px */
.p-8 { padding: 2rem; }       /* 32px */
.p-10 { padding: 2.5rem; }    /* 40px */
.p-12 { padding: 3rem; }      /* 48px */
.p-16 { padding: 4rem; }      /* 64px */
.p-20 { padding: 5rem; }      /* 80px */
.p-24 { padding: 6rem; }      /* 96px */
```

### Spacing Conventions
```css
/* Component Spacing */
.component-padding { @apply p-6 lg:p-8; }        /* Internal component spacing */
.section-spacing { @apply py-16 lg:py-24; }      /* Between major sections */
.element-spacing { @apply space-y-4 lg:space-y-6; } /* Between related elements */

/* Layout Spacing */
.container-margin { @apply mx-auto px-4 sm:px-6 lg:px-8; } /* Container margins */
.grid-gap { @apply gap-6 lg:gap-8; }             /* Grid/flex gaps */
```

### Responsive Spacing
```css
/* Mobile-first responsive spacing */
.responsive-padding {
  @apply p-4 sm:p-6 md:p-8 lg:p-12;
}

.responsive-margin {
  @apply m-4 sm:m-6 md:m-8 lg:m-12;
}
```

---

## 🔲 Component Patterns

### Card Components
```css
/* Basic Card */
.card {
  @apply bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow;
}

/* Elevated Card */
.card-elevated {
  @apply bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300;
}

/* Card with Header */
.card-header {
  @apply border-b border-gray-100 p-6 bg-gray-50 rounded-t-lg;
}

.card-body {
  @apply p-6;
}

.card-footer {
  @apply border-t border-gray-100 p-6 bg-gray-50 rounded-b-lg;
}
```

### Button Components
```css
/* Primary Button */
.btn-primary {
  @apply bg-blue-600 text-white px-6 py-3 rounded-lg font-medium 
         hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 
         transition-colors duration-200;
}

/* Secondary Button */
.btn-secondary {
  @apply bg-gray-100 text-gray-900 px-6 py-3 rounded-lg font-medium 
         hover:bg-gray-200 focus:ring-4 focus:ring-gray-100 
         transition-colors duration-200;
}

/* Accent Button */
.btn-accent {
  @apply bg-yellow-500 text-yellow-900 px-6 py-3 rounded-lg font-medium 
         hover:bg-yellow-600 focus:ring-4 focus:ring-yellow-200 
         transition-colors duration-200;
}

/* Button Sizes */
.btn-sm { @apply px-4 py-2 text-sm; }
.btn-md { @apply px-6 py-3 text-base; }
.btn-lg { @apply px-8 py-4 text-lg; }
```

### Input Components
```css
/* Text Input */
.input {
  @apply w-full px-4 py-3 border border-gray-300 rounded-lg 
         focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
         transition-colors duration-200;
}

/* Input with Label */
.input-group label {
  @apply block text-sm font-medium text-gray-700 mb-2;
}

.input-group input {
  @apply input;
}

/* Select Dropdown */
.select {
  @apply input appearance-none bg-white cursor-pointer;
}
```

### Navigation Components
```css
/* Navigation Link */
.nav-link {
  @apply text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md 
         font-medium transition-colors duration-200;
}

.nav-link.active {
  @apply text-blue-600 bg-blue-50;
}

/* Breadcrumb */
.breadcrumb {
  @apply flex items-center space-x-2 text-sm text-gray-500;
}

.breadcrumb a {
  @apply hover:text-blue-600 transition-colors;
}
```

---

## 📱 Responsive Design System

### Breakpoint Strategy
```javascript
// Tailwind CSS Breakpoints
const breakpoints = {
  'sm': '640px',   // Mobile landscape
  'md': '768px',   // Tablet
  'lg': '1024px',  // Desktop
  'xl': '1280px',  // Large desktop
  '2xl': '1536px'  // Extra large
}
```

### Grid System
```css
/* 12-Column Grid */
.grid-12 {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6;
}

/* Common Grid Patterns */
.grid-2-col { @apply grid grid-cols-1 md:grid-cols-2 gap-6; }
.grid-3-col { @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6; }
.grid-4-col { @apply grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6; }
```

### Container Patterns
```css
/* Page Container */
.container {
  @apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
}

/* Narrow Container */
.container-narrow {
  @apply max-w-4xl mx-auto px-4 sm:px-6 lg:px-8;
}

/* Wide Container */
.container-wide {
  @apply max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8;
}
```

---

## ✨ Animation & Transitions

### Transition Patterns
```css
/* Standard Transitions */
.transition-smooth {
  @apply transition-all duration-300 ease-in-out;
}

.transition-fast {
  @apply transition-all duration-150 ease-in-out;
}

.transition-slow {
  @apply transition-all duration-500 ease-in-out;
}
```

### Hover Effects
```css
/* Card Hover */
.hover-lift {
  @apply transform hover:-translate-y-1 hover:shadow-lg transition-all duration-300;
}

/* Button Hover */
.hover-scale {
  @apply transform hover:scale-105 transition-transform duration-200;
}

/* Image Hover */
.hover-zoom {
  @apply transform hover:scale-110 transition-transform duration-300 overflow-hidden;
}
```

### Loading States
```css
/* Skeleton Loading */
.skeleton {
  @apply animate-pulse bg-gray-200 rounded;
}

/* Spinner */
.spinner {
  @apply animate-spin rounded-full border-4 border-gray-200 border-t-blue-600;
}
```

---

## 🎯 Accessibility Guidelines

### Color Contrast Requirements
- **Normal Text**: Minimum 4.5:1 contrast ratio
- **Large Text**: Minimum 3:1 contrast ratio
- **UI Components**: Minimum 3:1 contrast ratio

### Focus States
```css
/* Focus Ring */
.focus-ring {
  @apply focus:outline-none focus:ring-4 focus:ring-blue-200 focus:ring-opacity-50;
}

/* Custom Focus */
.focus-custom {
  @apply focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500;
}
```

### Screen Reader Support
```css
/* Screen Reader Only */
.sr-only {
  @apply absolute w-px h-px p-0 -m-px overflow-hidden clip-rect(0,0,0,0) border-0;
}

/* Skip Links */
.skip-link {
  @apply sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 
         bg-blue-600 text-white px-4 py-2 z-50;
}
```

---

## 📐 Layout Patterns

### Hero Sections
```css
.hero {
  @apply relative bg-gradient-to-r from-blue-600 to-blue-800 text-white 
         py-20 lg:py-32 overflow-hidden;
}

.hero-content {
  @apply relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
}

.hero-title {
  @apply text-4xl md:text-6xl font-bold leading-tight mb-6;
}
```

### Section Layouts
```css
.section {
  @apply py-16 lg:py-24;
}

.section-header {
  @apply text-center mb-12 lg:mb-16;
}

.section-title {
  @apply text-3xl md:text-4xl font-bold text-gray-900 mb-4;
}

.section-subtitle {
  @apply text-lg text-gray-600 max-w-2xl mx-auto;
}
```

---

*Design system documentation for university website project*
*Maintained for consistency and scalability*
*Last Updated: November 2, 2025*