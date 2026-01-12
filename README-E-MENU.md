# White-Label E-Menu Platform

A fully configurable, white-label e-menu platform built with Sanity CMS and Next.js App Router. Features multi-language support (Arabic, English, Dutch), multi-currency with runtime conversion, RTL support, and mobile-first design.

## Features

### ✅ Core Features
- **White-label by default** - All branding configurable from Sanity
- **Multi-language support** - Arabic (ar), English (en), Dutch (du) with field-level localization
- **RTL support** - Automatic right-to-left layout for Arabic
- **Multi-currency** - Runtime currency conversion with configurable exchange rates
- **Mobile-first design** - Optimized for QR code experiences
- **Sticky category navigation** - Horizontal scrolling category tabs
- **Bottom sheet modals** - Native-like item detail modals
- **Skeleton loaders** - Smooth loading states
- **ISR with revalidation** - Fast, cached pages with automatic updates

### 🎨 Customization
- Custom logos (light/dark mode)
- Custom favicon
- Theme colors (primary, secondary, accent, etc.)
- Custom fonts
- Border radius configuration
- SEO meta tags
- Optional "powered by" branding toggle

## Project Structure

```
e-menu/
├── studio/                 # Sanity Studio configuration
│   └── src/
│       └── schemaTypes/
│           ├── singletons/
│           │   └── siteSettings.ts    # Global configuration
│           ├── documents/
│           │   ├── menuCategory.ts
│           │   ├── menuItem.ts
│           │   ├── modifierGroup.ts
│           │   └── modifierOption.ts
│           └── lib/
│               └── localizedFields.ts
├── frontend/              # Next.js App Router application
│   └── app/
│       ├── [lang]/        # Language-based routing
│       ├── components/
│       │   └── menu/      # Menu components
│       ├── contexts/      # React contexts (Language, Currency)
│       └── lib/           # Utilities
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Sanity account (for CMS hosting)

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Set up environment variables:**

Create `.env.local` files in both `studio/` and `frontend/` directories:

**studio/.env.local:**
```env
SANITY_STUDIO_PROJECT_ID=your-project-id
SANITY_STUDIO_DATASET=production
```

**frontend/.env.local:**
```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=your-read-token
```

3. **Run development servers:**
```bash
# Run both studio and frontend in parallel
npm run dev
```

This starts:
- Sanity Studio at `http://localhost:3333`
- Next.js frontend at `http://localhost:3000`

## Configuration

### 1. Site Settings (Sanity Studio)

Navigate to **Site Settings** in Sanity Studio to configure:

- **Basic Info**: Site name, logos, favicon
- **Languages**: Default language, supported languages, RTL languages
- **Currencies**: Default currency, supported currencies with exchange rates
- **Theme**: Colors, fonts, border radius
- **SEO**: Meta title, description, OG image
- **Branding**: Hide/show "powered by" branding

### 2. Menu Structure

1. **Menu Categories**: Create categories with localized titles and images
2. **Modifier Groups**: Define groups (e.g., "Size", "Toppings") with min/max selections
3. **Modifier Options**: Create options within groups with price deltas
4. **Menu Items**: Add items with:
   - Localized title and description
   - Base price (in default currency)
   - Category reference
   - Modifier groups
   - Allergens and calories (optional)
   - Featured flag

## Usage

### Language Routing

The app uses URL-based language routing:
- `/en` - English
- `/ar` - Arabic (RTL)
- `/du` - Dutch

Root `/` redirects to the default language.

### Currency Conversion

Currencies are converted at runtime based on exchange rates configured in Site Settings. The conversion happens client-side for instant updates.

### Localization

All user-facing text supports localization:
- Menu item titles and descriptions
- Category titles
- Modifier group and option titles
- Allergen labels

Use the language switcher in the header to change languages.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **CMS**: Sanity CMS
- **Styling**: Tailwind CSS 4
- **Image Optimization**: Next.js Image + Sanity Image URL
- **State Management**: React Context API
- **Type Safety**: TypeScript

## Performance

- **ISR**: Pages are statically generated and revalidated every 60 seconds
- **Image Optimization**: Automatic image optimization via Sanity CDN
- **Code Splitting**: Automatic route-based code splitting
- **Skeleton Loaders**: Smooth loading states

## Deployment

### Sanity Studio

Deploy to Sanity Hosting:
```bash
cd studio
npm run deploy
```

### Next.js Frontend

Deploy to Vercel, Netlify, or your preferred platform:

```bash
cd frontend
npm run build
npm run start
```

Ensure environment variables are set in your deployment platform.

## Future Extensions

The platform is designed to support:
- Multiple menus per site
- Time-based availability
- QR code analytics
- Ordering integration
- AI-powered translation

## License

[Your License Here]
