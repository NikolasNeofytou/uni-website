# Setup & Installation Guide

## 🚀 Quick Start

### Prerequisites
- **Node.js**: Version 18.17 or later
- **npm**: Version 9.0 or later (comes with Node.js)
- **Git**: For version control
- **VS Code**: Recommended code editor with extensions

### Installation Steps

#### 1. Clone the Repository
```bash
git clone https://github.com/your-username/uni-website.git
cd uni-website
```

#### 2. Install Dependencies
```bash
npm install
```

#### 3. Start Development Server
```bash
npm run dev
```

#### 4. Open in Browser
Navigate to `http://localhost:3000` to view the website.

---

## 📦 Project Dependencies

### Core Framework Dependencies
```json
{
  "next": "14.0.3",
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "typescript": "^5.2.2"
}
```

### Styling & UI Dependencies
```json
{
  "tailwindcss": "^3.3.5",
  "autoprefixer": "^10.4.16",
  "postcss": "^8.4.31",
  "framer-motion": "^10.16.5",
  "lucide-react": "^0.294.0"
}
```

### Date & Calendar Dependencies
```json
{
  "react-calendar": "^4.6.0",
  "date-fns": "^2.30.0"
}
```

### Development Dependencies
```json
{
  "@types/node": "^20.8.10",
  "@types/react": "^18.2.37",
  "@types/react-dom": "^18.2.15",
  "eslint": "^8.53.0",
  "eslint-config-next": "14.0.3"
}
```

---

## ⚙️ Configuration Files

### Next.js Configuration (`next.config.js`)
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: [
      'images.unsplash.com', // For demo images
      'via.placeholder.com', // For placeholder images
    ],
  },
  // Enable gzip compression
  compress: true,
  
  // Custom headers for security
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
```

### TypeScript Configuration (`tsconfig.json`)
```json
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "es6"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

### Tailwind CSS Configuration (`tailwind.config.js`)
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        accent: {
          50: '#fefce8',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#713f12',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-subtle': 'bounceSubtle 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceSubtle: {
          '0%, 20%, 50%, 80%, 100%': { transform: 'translateY(0)' },
          '40%': { transform: 'translateY(-5px)' },
          '60%': { transform: 'translateY(-3px)' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}
```

### PostCSS Configuration (`postcss.config.js`)
```javascript
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

### ESLint Configuration (`.eslintrc.json`)
```json
{
  "extends": "next/core-web-vitals",
  "rules": {
    "react/no-unescaped-entities": "off",
    "@next/next/no-page-custom-font": "off",
    "prefer-const": "error",
    "no-unused-vars": "warn"
  }
}
```

---

## 🛠️ Development Scripts

### Package.json Scripts
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "lint:fix": "next lint --fix",
    "type-check": "tsc --noEmit",
    "clean": "rm -rf .next",
    "export": "next build && next export"
  }
}
```

### Script Descriptions
- **`npm run dev`**: Start development server with hot reloading
- **`npm run build`**: Create optimized production build
- **`npm run start`**: Start production server (requires build first)
- **`npm run lint`**: Run ESLint to check code quality
- **`npm run lint:fix`**: Automatically fix linting issues
- **`npm run type-check`**: Check TypeScript types without building

---

## 🌍 Environment Configuration

### Environment Variables (`.env.local`)
```bash
# Site Configuration
NEXT_PUBLIC_SITE_NAME="University Name"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
NEXT_PUBLIC_SITE_DESCRIPTION="Modern university website"

# Analytics (Optional)
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID="your-ga-id"
NEXT_PUBLIC_GOOGLE_TAG_MANAGER_ID="your-gtm-id"

# API Configuration (Future)
API_BASE_URL="https://api.university.edu"
DATABASE_URL="your-database-connection-string"

# Email Configuration (Future)
SMTP_HOST="smtp.university.edu"
SMTP_PORT="587"
SMTP_USER="website@university.edu"
SMTP_PASS="your-smtp-password"
```

### Environment File Structure
```
.env                # Default values for all environments
.env.local          # Local development (not committed to Git)
.env.development    # Development environment
.env.production     # Production environment
.env.staging        # Staging environment (if applicable)
```

---

## 🚀 Deployment Guide

### Vercel Deployment (Recommended)

#### 1. Install Vercel CLI
```bash
npm i -g vercel
```

#### 2. Deploy to Vercel
```bash
vercel
```

#### 3. Configure Vercel Project
```json
{
  "name": "uni-website",
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/next"
    }
  ],
  "env": {
    "NEXT_PUBLIC_SITE_URL": "https://your-domain.vercel.app"
  }
}
```

### Netlify Deployment

#### 1. Build Settings
- **Build command**: `npm run build`
- **Publish directory**: `.next`
- **Node version**: `18.x`

#### 2. Environment Variables
Configure in Netlify dashboard:
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SITE_NAME`

### Traditional Hosting

#### 1. Build for Production
```bash
npm run build
npm run export
```

#### 2. Upload Static Files
Upload the `out` folder to your web server.

---

## 🔧 VS Code Setup

### Recommended Extensions
```json
{
  "recommendations": [
    "bradlc.vscode-tailwindcss",
    "ms-vscode.vscode-typescript-next",
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint",
    "ms-vscode.vscode-json",
    "formulahendry.auto-rename-tag",
    "christian-kohler.path-intellisense"
  ]
}
```

### VS Code Settings (`.vscode/settings.json`)
```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.preferences.importModuleSpecifier": "relative",
  "emmet.includeLanguages": {
    "typescript": "html",
    "typescriptreact": "html"
  },
  "tailwindCSS.includeLanguages": {
    "typescript": "html",
    "typescriptreact": "html"
  }
}
```

---

## 🗄️ Database Setup (Future)

### PostgreSQL Configuration
```bash
# Install PostgreSQL (macOS)
brew install postgresql

# Start PostgreSQL service
brew services start postgresql

# Create database
createdb university_website
```

### Prisma Setup (Planned)
```bash
# Install Prisma
npm install prisma @prisma/client

# Initialize Prisma
npx prisma init

# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev
```

---

## 📊 Performance Monitoring

### Core Web Vitals Setup
```javascript
// pages/_app.tsx (future implementation)
export function reportWebVitals(metric) {
  console.log(metric)
  
  // Send to analytics
  if (process.env.NODE_ENV === 'production') {
    // gtag('event', metric.name, {
    //   value: Math.round(metric.value),
    //   event_label: metric.id,
    // })
  }
}
```

### Lighthouse CI Configuration
```json
{
  "ci": {
    "collect": {
      "url": ["http://localhost:3000/"],
      "startServerCommand": "npm start"
    },
    "assert": {
      "assertions": {
        "categories:performance": ["warn", {"minScore": 0.9}],
        "categories:accessibility": ["error", {"minScore": 0.9}],
        "categories:best-practices": ["warn", {"minScore": 0.9}],
        "categories:seo": ["error", {"minScore": 0.9}]
      }
    }
  }
}
```

---

## 🐛 Troubleshooting

### Common Issues

#### Port 3000 Already in Use
```bash
# Find process using port 3000
lsof -ti:3000

# Kill process
kill -9 $(lsof -ti:3000)

# Or use different port
npm run dev -- -p 3001
```

#### TypeScript Errors
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Check TypeScript
npm run type-check
```

#### Styling Issues
```bash
# Rebuild Tailwind CSS
npx tailwindcss -i ./src/app/globals.css -o ./output.css --watch

# Clear browser cache
# Hard refresh: Ctrl+F5 (Windows) or Cmd+Shift+R (Mac)
```

### Getting Help
- 📚 **Documentation**: Check project README and docs folder
- 🐛 **Issues**: Create GitHub issue with detailed description
- 💬 **Discussions**: Use GitHub Discussions for questions
- 📧 **Contact**: Reach out to development team

---

*Setup guide maintained for university website project*
*Last Updated: November 2, 2025*
*For additional help, see troubleshooting section or contact support*