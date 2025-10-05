# DOS | E - Barber Platform

Professional platform for barbers with reputation system, achievements, and education features.

## Tech Stack

- **Next.js 13.5** (App Router)
- **TypeScript** 5.2
- **TailwindCSS** 3.3 with custom theme tokens
- **Framer Motion** for animations
- **React Query** (@tanstack/react-query) for server state
- **Zustand** for local UI state
- **Supabase** for database
- **Radix UI** for accessible components
- **PWA** ready with manifest and service worker

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Landing page
│   └── (app)/             # App route group
│       ├── dashboard/     # Dashboard page
│       └── profile/       # Profile page with tabs
├── components/
│   ├── ui/                # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Badge.tsx
│   │   ├── Avatar.tsx
│   │   ├── Card.tsx
│   │   ├── WorkCard.tsx
│   │   ├── AchievementCard.tsx
│   │   ├── UserProfileCard.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── RatingStars.tsx
│   │   └── ReviewsCompactRow.tsx
│   └── layout/            # Layout components
│       ├── Sidebar.tsx
│       ├── RightSidebar.tsx
│       └── AppLayout.tsx
├── features/              # Feature blocks
│   ├── ReputationBlock.tsx
│   ├── AchievementsGrid.tsx
│   ├── Gallery.tsx
│   └── NotificationsList.tsx
├── lib/                   # Utilities and setup
│   ├── supabase.ts       # Supabase client
│   ├── react-query.tsx   # React Query provider
│   ├── store.ts          # Zustand store
│   └── cn.ts             # Class name utility
├── config/                # Configuration
│   ├── theme.ts          # Theme tokens
│   ├── constants.ts      # App constants
│   └── routes.ts         # Route definitions
├── types/                 # TypeScript types
│   └── index.ts
└── styles/
    └── globals.css       # Global styles

public/
├── manifest.json          # PWA manifest
└── sw.js                  # Service worker
```

## Design Tokens

### Colors
- **Dark Background**: `#0D0D0D`
- **Gold Accent**: `#FFC107`
- **Barber Pole**: `linear-gradient(90deg, #E53935 0%, #1E88E5 100%)`

### Radius Scale
- sm: `12px`
- md: `16px`
- lg: `20px`
- xl: `24px`
- 2xl: `28px`

### Typography
- H1-H6 with consistent line heights (1.2)
- Body: 1rem / 1.5
- Caption: 0.875rem / 1.5

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env
   ```
   Add your Supabase credentials.

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking
- `npm run format` - Format code with Prettier

## Key Features

### UI Components
All components are fully typed with TypeScript and use CVA for variant management:
- Button (primary, secondary, outline, icon variants)
- Input (text, password, search with error states)
- Badge (status, achievement, counter, premium)
- Avatar (with online indicator and badge support)
- Card system with hover effects
- WorkCard (Instagram-like with work of month/year flags)
- AchievementCard (Hamster Kombat style with progress)

### Feature Components
- **ReputationBlock**: Shows total score, weekly growth, breakdown by category
- **AchievementsGrid**: Displays achievements with locked/unlocked/in-progress states
- **Gallery**: Responsive grid (3/2/1 columns) for works
- **NotificationsList**: Right sidebar notifications with rewards

### Layouts
- **Sidebar**: Twitter-like navigation with menu items and user panel
- **RightSidebar**: Notifications feed
- **AppLayout**: Complete layout wrapper with sidebars

### Profile Page Features
Three tabs:
1. **Статистика**: Reputation block + compact reviews row + motivation
2. **Публикации**: Gallery with work cards
3. **Достижения**: Achievements grid with premium section

## Styling Conventions

- All components use `cn()` utility for class merging
- Colors use custom Tailwind tokens (dark, gold, barber)
- Animations via Framer Motion for entrance effects
- Hover states on interactive elements
- Consistent spacing using 8px system

## State Management

- **React Query**: Server data fetching and caching
- **Zustand**: Local UI state (modals, toasts, sidebar)
- All state is typed with TypeScript

## PWA Features

- Offline-ready with service worker
- Installable on mobile/desktop
- Manifest configured with brand colors
- Lighthouse PWA compliant

## Notes

- Components are props-driven and composable
- No page-specific UI in pages - only composition
- Mock data provided for development
- Ready for Supabase integration
- All imports use absolute paths (@/...)
