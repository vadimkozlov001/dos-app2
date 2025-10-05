#!/bin/bash

# Feed & Content
mkdir -p src/app/feed/{works,teachers-videos,challenges,ads}
cat > src/app/feed/works/page.tsx << 'EOF'
export default function FeedWorksPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-30 Works feed</h1>
    </main>
  );
}
EOF

cat > src/app/feed/teachers-videos/page.tsx << 'EOF'
export default function TeachersVideosPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-31 Teachers videos</h1>
    </main>
  );
}
EOF

cat > src/app/feed/challenges/page.tsx << 'EOF'
export default function ChallengesPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-32 Challenges</h1>
    </main>
  );
}
EOF

cat > src/app/feed/ads/page.tsx << 'EOF'
export default function FeedAdsPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-33 Ads & Shop promos</h1>
    </main>
  );
}
EOF

# Profiles
mkdir -p src/app/profile/{barber,director,barbershop,branch}
cat > src/app/profile/barber/page.tsx << 'EOF'
export default function BarberProfilePage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-40 Barber profile</h1>
    </main>
  );
}
EOF

cat > src/app/profile/director/page.tsx << 'EOF'
export default function DirectorProfilePage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-41 Director profile</h1>
    </main>
  );
}
EOF

cat > src/app/profile/barbershop/page.tsx << 'EOF'
export default function BarbershopProfilePage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-42 Barbershop profile</h1>
    </main>
  );
}
EOF

cat > src/app/profile/branch/page.tsx << 'EOF'
export default function BranchProfilePage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-43 Branch profile</h1>
    </main>
  );
}
EOF

# Achievements
mkdir -p src/app/achievements/{grid,detail,trophy,leaderboards}
cat > src/app/achievements/grid/page.tsx << 'EOF'
export default function AchievementsGridPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-50 Achievements grid</h1>
    </main>
  );
}
EOF

cat > src/app/achievements/detail/page.tsx << 'EOF'
export default function AchievementDetailPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-51 Achievement detail</h1>
    </main>
  );
}
EOF

cat > src/app/achievements/trophy/page.tsx << 'EOF'
export default function TrophyPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-52 DOS-E trophy page</h1>
    </main>
  );
}
EOF

cat > src/app/achievements/leaderboards/page.tsx << 'EOF'
export default function LeaderboardsPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-53 Leaderboards</h1>
    </main>
  );
}
EOF

# Courses
mkdir -p src/app/courses/{catalog,detail,my-learning}
cat > src/app/courses/catalog/page.tsx << 'EOF'
export default function CoursesCatalogPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-60 Courses catalog</h1>
    </main>
  );
}
EOF

cat > src/app/courses/detail/page.tsx << 'EOF'
export default function CourseDetailPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-61 Course detail</h1>
    </main>
  );
}
EOF

cat > src/app/courses/my-learning/page.tsx << 'EOF'
export default function MyLearningPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-62 My learning</h1>
    </main>
  );
}
EOF

# Works
mkdir -p src/app/works/{gallery,detail,upload}
cat > src/app/works/gallery/page.tsx << 'EOF'
export default function WorksGalleryPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-70 Works gallery</h1>
    </main>
  );
}
EOF

cat > src/app/works/detail/page.tsx << 'EOF'
export default function WorkDetailPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-71 Work detail</h1>
    </main>
  );
}
EOF

cat > src/app/works/upload/page.tsx << 'EOF'
export default function UploadWorkPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-72 Upload work</h1>
    </main>
  );
}
EOF

# Ratings
mkdir -p src/app/ratings/{top-barbers,top-works,top-teachers}
cat > src/app/ratings/top-barbers/page.tsx << 'EOF'
export default function TopBarbersPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-80 Top barbers</h1>
    </main>
  );
}
EOF

cat > src/app/ratings/top-works/page.tsx << 'EOF'
export default function TopWorksPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-81 Top works</h1>
    </main>
  );
}
EOF

cat > src/app/ratings/top-teachers/page.tsx << 'EOF'
export default function TopTeachersPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-82 Top teachers</h1>
    </main>
  );
}
EOF

# Vacancies
mkdir -p src/app/vacancies/{list,ads-manager}
cat > src/app/vacancies/list/page.tsx << 'EOF'
export default function VacanciesListPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-90 Vacancies</h1>
    </main>
  );
}
EOF

cat > src/app/vacancies/ads-manager/page.tsx << 'EOF'
export default function AdsManagerPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-91 Ads manager</h1>
    </main>
  );
}
EOF

# Payments
mkdir -p src/app/payments/{premium,checkout,history}
cat > src/app/payments/premium/page.tsx << 'EOF'
export default function PremiumPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-100 Premium paywall</h1>
    </main>
  );
}
EOF

cat > src/app/payments/checkout/page.tsx << 'EOF'
export default function CheckoutPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-101 Checkout</h1>
    </main>
  );
}
EOF

cat > src/app/payments/history/page.tsx << 'EOF'
export default function BillingHistoryPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-102 Billing history</h1>
    </main>
  );
}
EOF

# Notifications
mkdir -p src/app/notifications/{center,templates}
cat > src/app/notifications/center/page.tsx << 'EOF'
export default function NotificationsCenterPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-110 Notifications center detailed</h1>
    </main>
  );
}
EOF

cat > src/app/notifications/templates/page.tsx << 'EOF'
export default function NotificationTemplatesPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-111 Email & Push templates</h1>
    </main>
  );
}
EOF

# Settings
mkdir -p src/app/settings/{account,privacy,notifications,security,connections,data}
cat > src/app/settings/account/page.tsx << 'EOF'
export default function AccountSettingsPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-120 Account</h1>
    </main>
  );
}
EOF

cat > src/app/settings/privacy/page.tsx << 'EOF'
export default function PrivacySettingsPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-121 Privacy</h1>
    </main>
  );
}
EOF

cat > src/app/settings/notifications/page.tsx << 'EOF'
export default function NotificationsSettingsPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-122 Notifications</h1>
    </main>
  );
}
EOF

cat > src/app/settings/security/page.tsx << 'EOF'
export default function SecuritySettingsPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-123 Security</h1>
    </main>
  );
}
EOF

cat > src/app/settings/connections/page.tsx << 'EOF'
export default function ConnectionsSettingsPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-124 Connections branch/director</h1>
    </main>
  );
}
EOF

cat > src/app/settings/data/page.tsx << 'EOF'
export default function DataSettingsPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-125 Data export & delete</h1>
    </main>
  );
}
EOF

# Support
mkdir -p src/app/support/{help,contact,policies}
cat > src/app/support/help/page.tsx << 'EOF'
export default function HelpCenterPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-130 Help center</h1>
    </main>
  );
}
EOF

cat > src/app/support/contact/page.tsx << 'EOF'
export default function ContactSupportPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-131 Report bug & Contact</h1>
    </main>
  );
}
EOF

cat > src/app/support/policies/page.tsx << 'EOF'
export default function PoliciesPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-132 Terms & Privacy</h1>
    </main>
  );
}
EOF

# Admin
mkdir -p src/app/admin/{users,content,shops,achievements,ads}
cat > src/app/admin/users/page.tsx << 'EOF'
export default function AdminUsersPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-140 Users moderation</h1>
    </main>
  );
}
EOF

cat > src/app/admin/content/page.tsx << 'EOF'
export default function AdminContentPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-141 Content moderation</h1>
    </main>
  );
}
EOF

cat > src/app/admin/shops/page.tsx << 'EOF'
export default function AdminShopsPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-142 Shops & Branches moderation</h1>
    </main>
  );
}
EOF

cat > src/app/admin/achievements/page.tsx << 'EOF'
export default function AdminAchievementsPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-143 Achievements rules</h1>
    </main>
  );
}
EOF

cat > src/app/admin/ads/page.tsx << 'EOF'
export default function AdminAdsPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-144 Ads moderation</h1>
    </main>
  );
}
EOF

# States
mkdir -p src/app/states/{empty,errors,loading}
cat > src/app/states/empty/page.tsx << 'EOF'
export default function EmptyStatesPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-170 Empty states</h1>
    </main>
  );
}
EOF

cat > src/app/states/errors/page.tsx << 'EOF'
export default function ErrorStatesPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-171 Error states</h1>
    </main>
  );
}
EOF

cat > src/app/states/loading/page.tsx << 'EOF'
export default function LoadingStatesPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-[#0D0D0D] text-white">
      <h1 className="text-3xl font-bold">W-172 Loading states</h1>
    </main>
  );
}
EOF

echo "All pages created successfully!"
