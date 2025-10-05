# DOS | E - Project Structure Documentation

## Overview

Full front-end project structure for DOS | E platform using Next.js 13+ (App Router), TypeScript, and TailwindCSS with iOS 16/17 design system.

**Total Pages Created: 65**

## Navigation

All pages are accessible via the sidebar navigation component at `/src/components/navigation/SiteNav.tsx`

**Site Map:** Visit `/site-map` to see all pages organized by section

## Project Structure

```
src/
├── app/
│   ├── marketing/          # Marketing & Info (5 pages)
│   ├── auth/               # Auth & Onboarding (7 pages)
│   ├── dashboard/          # Dashboard (3 pages)
│   ├── feed/               # Feed & Content (4 pages)
│   ├── profile/            # Profiles (4 pages)
│   ├── achievements/       # Achievements & Gamification (4 pages)
│   ├── courses/            # Courses & Events (3 pages)
│   ├── works/              # Works (3 pages)
│   ├── ratings/            # Ratings (3 pages)
│   ├── vacancies/          # Vacancies & Ads (2 pages)
│   ├── payments/           # Payments & Premium (3 pages)
│   ├── notifications/      # Notifications (2 pages)
│   ├── settings/           # Settings (6 pages)
│   ├── support/            # Support & Legal (3 pages)
│   ├── admin/              # Admin (5 pages)
│   ├── states/             # States (3 pages)
│   ├── site-map/           # Site navigation overview
│   └── page.tsx            # Home/Landing
├── components/
│   ├── navigation/
│   │   ├── SiteNav.tsx     # Main navigation sidebar
│   │   └── NavLayout.tsx   # Layout wrapper with nav
│   ├── ui/                 # iOS-style UI components
│   └── layout/             # Layout components
└── ...
```

## Pages by Section

### 0. Marketing & Info (W-01 to W-05)
- `/marketing/landing` - W-01 Landing
- `/marketing/pricing` - W-02 Pricing & Premium
- `/marketing/about` - W-03 About & Brand
- `/marketing/blog` - W-04 Blog & Press
- `/marketing/errors` - W-05 Error pages 404/500

### 1. Auth & Onboarding (W-10 to W-16)
- `/auth/sign-in` - W-10 Sign in
- `/auth/sign-up` - W-11 Sign up with role
- `/auth/2fa` - W-12 2FA / Code
- `/auth/reset-password` - W-13 Reset password
- `/auth/consents` - W-14 Consents
- `/auth/onboarding` - W-15 Onboarding wizard steps
- `/auth/empty` - W-16 Empty state after onboarding

### 2. Dashboard (W-20 to W-22)
- `/dashboard/main` - W-20 Main dashboard
- `/dashboard/notifications` - W-21 Notifications center
- `/dashboard/search` - W-22 Global search

### 3. Feed & Content (W-30 to W-33)
- `/feed/works` - W-30 Works feed
- `/feed/teachers-videos` - W-31 Teachers videos
- `/feed/challenges` - W-32 Challenges
- `/feed/ads` - W-33 Ads & Shop promos

### 4. Profiles (W-40 to W-43)
- `/profile/barber` - W-40 Barber profile
- `/profile/director` - W-41 Director profile
- `/profile/barbershop` - W-42 Barbershop profile
- `/profile/branch` - W-43 Branch profile

### 5. Achievements & Gamification (W-50 to W-53)
- `/achievements/grid` - W-50 Achievements grid
- `/achievements/detail` - W-51 Achievement detail
- `/achievements/trophy` - W-52 DOS-E trophy page
- `/achievements/leaderboards` - W-53 Leaderboards

### 6. Courses & Events (W-60 to W-62)
- `/courses/catalog` - W-60 Courses catalog
- `/courses/detail` - W-61 Course detail
- `/courses/my-learning` - W-62 My learning

### 7. Works (W-70 to W-72)
- `/works/gallery` - W-70 Works gallery
- `/works/detail` - W-71 Work detail
- `/works/upload` - W-72 Upload work

### 8. Ratings (W-80 to W-82)
- `/ratings/top-barbers` - W-80 Top barbers
- `/ratings/top-works` - W-81 Top works
- `/ratings/top-teachers` - W-82 Top teachers

### 9. Vacancies & Ads (W-90 to W-91)
- `/vacancies/list` - W-90 Vacancies
- `/vacancies/ads-manager` - W-91 Ads manager

### 10. Payments & Premium (W-100 to W-102)
- `/payments/premium` - W-100 Premium paywall
- `/payments/checkout` - W-101 Checkout
- `/payments/history` - W-102 Billing history

### 11. Notifications (W-110 to W-111)
- `/notifications/center` - W-110 Notifications center detailed
- `/notifications/templates` - W-111 Email & Push templates

### 12. Settings (W-120 to W-125)
- `/settings/account` - W-120 Account
- `/settings/privacy` - W-121 Privacy
- `/settings/notifications` - W-122 Notifications
- `/settings/security` - W-123 Security
- `/settings/connections` - W-124 Connections branch/director
- `/settings/data` - W-125 Data export & delete

### 13. Support & Legal (W-130 to W-132)
- `/support/help` - W-130 Help center
- `/support/contact` - W-131 Report bug & Contact
- `/support/policies` - W-132 Terms & Privacy

### 14. Admin (W-140 to W-144)
- `/admin/users` - W-140 Users moderation
- `/admin/content` - W-141 Content moderation
- `/admin/shops` - W-142 Shops & Branches moderation
- `/admin/achievements` - W-143 Achievements rules
- `/admin/ads` - W-144 Ads moderation

### 15. States (W-170 to W-172)
- `/states/empty` - W-170 Empty states
- `/states/errors` - W-171 Error states
- `/states/loading` - W-172 Loading states

## Design System

### iOS 16/17 Style
- **Font:** SF Pro (system-ui)
- **Rounded corners:** 13px-32px (iOS-style)
- **Colors:**
  - Dark theme by default
  - iOS color palette (blue, green, red, gold accents)
  - Frosted glass effects with backdrop blur
- **Shadows:** Soft iOS-style shadows
- **Animations:** Spring animations with Framer Motion

### Theme
- Dark mode enabled by default
- Toggle available in sidebar
- Full light/dark mode support

## Technology Stack

- **Framework:** Next.js 13+ (App Router)
- **Language:** TypeScript
- **Styling:** TailwindCSS
- **UI Components:** Custom iOS-style components
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **Theme:** next-themes

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Navigation Features

- **Sidebar Navigation:** Fixed left sidebar with all pages organized by section
- **Active State:** Current page highlighted in navigation
- **W-Code Display:** Each link shows its W-code for easy reference
- **Responsive:** Sidebar adapts to screen size
- **Theme Toggle:** Dark/Light mode switcher in sidebar

## Next Steps

Each placeholder page is ready for implementation. Simply replace the placeholder content in each `page.tsx` file with your actual component implementation.

## File Naming Convention

All files follow kebab-case naming:
- Folders: `snake-case` or `kebab-case`
- Components: `PascalCase.tsx`
- Pages: `page.tsx` (Next.js convention)
- No Cyrillic characters in filenames

---

**Project Status:** ✅ Structure Complete - Ready for Implementation
**Build Status:** ✅ All 65 pages building successfully
**Navigation:** ✅ Full sidebar navigation implemented
