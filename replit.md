# Nature's Grace - Replit Agent Guide

## Overview

Nature's Grace is a calm wellness mobile application built with React Native (Expo) and an Express backend. The platform is designed to feel grounded, premium, and gentle - never trendy, flashy, or urgent. The core philosophy is "everything optional, nothing demanding."

The application follows a cross-platform architecture supporting iOS, Android, and web platforms through Expo's unified development experience. The backend serves as an API layer with PostgreSQL database support via Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React Native with Expo SDK 54
- **Navigation**: React Navigation with bottom tab navigation as the primary pattern
  - Root Stack Navigator wraps Auth screens + Main Tab Navigator
  - Auth screens (Login, Signup, ForgotPassword) are outside tab navigation, no tab bar shown
  - Login is the initial route; Login/Signup navigate to Main via navigation.reset()
  - Five main tabs: Home, Wellness, Explore (Community), Mood, Profile
  - Modal screens presented via native stack navigator
- **State Management**: TanStack React Query for server state
- **Styling**: StyleSheet-based with centralized theme constants in `client/constants/theme.ts`
- **Path Aliases**: `@/` maps to `./client`, `@shared/` maps to `./shared`

### Design Constraints
Critical UI requirements from design guidelines:
- Home screen must NOT scroll - entire content fits in one viewport
- No background images, landscapes, or mountains
- Minimal animations
- Earthy olive-green color palette: #EDE5BE (backgrounds), #D3CA96 (cards), #B8AF6F (containers/dividers), #80853B (buttons), #4A5A2B (nav bar), #314024 (headings/text)
- Buttons use #80853B with #64722F hover states
- Navigation bar uses dark olive #4A5A2B with light #EDE5BE text/icons
- Rounded corners throughout
- Practitioner-flow pages (PractitionerProfile, CategoryDetail, BookSession, SessionSummary) use minimal headers without big titles

### Backend Architecture
- **Framework**: Express 5 with TypeScript
- **Entry Point**: `server/index.ts`
- **Routes**: Registered in `server/routes.ts` - all API routes should be prefixed with `/api`
- **Storage**: Abstracted via `IStorage` interface in `server/storage.ts` with in-memory implementation (MemStorage)
- **CORS**: Configured for Replit domains and localhost development

### Database Schema
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts`
- **Current Tables**: 
  - `users` table with id (UUID), username (unique), password fields
- **Migrations**: Output to `./migrations` directory
- **Schema Validation**: Zod schemas generated via drizzle-zod

### Project Structure
```
client/           # React Native frontend
  components/     # Reusable UI components
  constants/      # Theme, colors, spacing
  data/           # Mock data (practitioners.ts)
  hooks/          # Custom React hooks
  lib/            # Utilities (query client, API helpers)
  navigation/     # Navigation configuration
  screens/        # Screen components
server/           # Express backend
  index.ts        # Server entry point
  routes.ts       # API route registration
  storage.ts      # Data storage abstraction
shared/           # Shared code between client/server
  schema.ts       # Drizzle database schema
```

### Wellness Flow (Section 3)
- **Categories**: Healings, Counseling, Therapies, Spiritual Guidance
- **Navigation**: Wellness cards → CategoryDetailScreen → PractitionerProfileScreen → Placeholder Booking
- **Mock Data**: `client/data/practitioners.ts` - 14 practitioners across 4 categories
- **Screens**:
  - `CategoryDetailScreen`: Shows category description + practitioner list
  - `PractitionerProfileScreen`: Shows photo, bio, experience, certifications, rating, price, "Book Session" button

### Journal Feature (Section 4 - Mood Tab)
- **Main Screen**: `MoodScreen.tsx` - Journal hub with mood selection and navigation
- **UI-Only Implementation**: No data persistence, resets on reload
- **Features**:
  1. **Write Entry**: Opens `JournalEditorScreen` with date, multiline input, save button
  2. **Mood Selection**: 4 mood chips (Peaceful, Grateful, Anxious, Hopeful) with visual highlight and "Mood recorded" confirmation
  3. **Recent Entries**: `JournalEntriesListScreen` → `JournalEntryViewScreen` (5 mock entries)
  4. **Gratitude Log**: `GratitudeScreen` → `AddGratitudeScreen` (5 mock gratitudes)
  5. **Monthly Overview**: `MonthlyOverviewScreen` with stats blocks and reflective summary
- **Navigation**: All screens have back button, linear flow, Journal tab always returns to main

### Settings & Session History (Profile Drawer)
- **UI-Only Implementation**: No data persistence, no backend
- **Settings Screen** (`SettingsScreen.tsx`): Account section (Edit Profile, Change Password), Preferences section (Notifications toggle, Dark Mode toggle - visual only), Support section (Help, Contact, About Nature's Grace)
- **Session History Screen** (`SessionHistoryScreen.tsx`): Scrollable list of 5 mock session cards with practitioner name, service type, date, status (Completed/Upcoming/Cancelled), duration
- **Session Detail Screen** (`SessionDetailScreen.tsx`): Full session details with practitioner, service, date/time, duration, price, status. Upcoming sessions show "Join Session" and "Cancel Session" buttons (visual only)
- **Profile Drawer Wiring**: All drawer items navigate to dedicated screens (no more Placeholder screens)
  - Session History section: Session History → SessionHistoryScreen, My Reviews → MyReviewsScreen, Favorites → FavoritesScreen
  - Settings section: Account Info → SettingsScreen, Payment Methods → PaymentMethodsScreen, Notifications → NotificationsScreen, Support → SupportScreen
- **Profile Section Screens** (all UI-only with mock data):
  - `EditProfileScreen.tsx`: Profile editing form (name, email, phone, bio) with "Save Changes" button and temporary confirmation
  - `ChangePasswordScreen.tsx`: Password change form (current, new, confirm) with requirements note and temporary confirmation
  - `MyReviewsScreen.tsx`: 4 mock review cards with practitioner name, service, star ratings, review text, date
  - `FavoritesScreen.tsx`: 4 favorited practitioner cards with heart icons and "View Profile" buttons
  - `PaymentMethodsScreen.tsx`: 2 saved cards (Visa 4242 default, Mastercard 8531) with delete icons and "Add Payment Method" button
  - `HelpScreen.tsx`: 5 expandable FAQ sections with toggle visibility
  - `ContactScreen.tsx`: Contact info cards (email, phone, hours) plus "Send Message" form with confirmation
  - `AboutScreen.tsx`: App logo, name, version 1.0.0, description, mission statement, "11 Years of Healing" badge
  - `SupportScreen.tsx`: Support hub with 3 navigable cards linking to Help, Contact, About screens

### Resources (Home Card)
- **UI-Only Implementation**: No data persistence, no backend, no media playback
- **Resources Screen** (`ResourcesScreen.tsx`): Scrollable list organized into 3 sections
  - **Articles** (3): "Understanding Energy Balance", "Journaling as Reflection", "Breathing for Calm" — each with "Open" button
  - **Audio Sessions** (3): "5-minute grounding" (5 min), "Evening reset" (10 min), "Body awareness" (8 min) — each with duration and "Play" button
  - **Practices** (3): "Morning intention", "Gratitude pause", "Gentle breathing" — each with "Start" button
- **Resource Detail Screen** (`ResourceDetailScreen.tsx`): Title, section label, optional duration, body text with placeholder content
- **Home Wiring**: "Resources & Courses" action card on HomeScreen navigates to Resources screen
- **Mock Data**: Exported from `ResourcesScreen.tsx` as `mockResources` array, shared with detail screen

### NG Store (Home Card)
- **UI-Only Implementation**: No backend, no checkout, no payments, no inventory
- **Mock Data**: `client/data/storeProducts.ts` - 6 categories, 3 products each
- **Categories**: Spiritual Manifestation & Protection, Mindful Radiance, Conscious Nutrition, Spirit & Space, Sacred Rituals, Daily Vitality
- **Screens**:
  - `NGStoreScreen`: Intro text + 2-column category card grid
  - `StoreCategoryProductsScreen`: Scrollable product cards with image placeholder, name, description, price, "View" button
  - `StoreProductDetailScreen`: Product image placeholder, category label, name, price, description, "Add to Cart" button with temporary "Added to cart" confirmation
- **Navigation**: Home "Nature's Grace Store" card → NGStore → StoreCategoryProducts → StoreProductDetail, all in RootStackNavigator
- **Design**: Matches wellness card style with rounded corners, muted palette, no banners/badges/ratings

### Practitioner Interface
- **Login Credentials**: practitioner@naturesgrace.com / pract@123
- **UI-Only Implementation**: All mock data, no backend, no persistence
- **Navigation**: PractitionerTabNavigator with 5 tabs (Home, Sessions, Community, Resources, Journal)
- **Mock Data**: `client/data/practitionerMockData.ts` - 7 sessions, earnings, 4 reviews
- **Screens**:
  - `PractitionerHomeScreen`: Nature's Grace branding with "Practitioner" label, greeting, Today's Sessions carousel, 4 action cards (View Schedule, My Profile, Earnings, Reviews)
  - `PractitionerSessionsScreen`: Full session list with user name, service, date/time/duration, status badges (Upcoming/Completed/Cancelled)
  - `PractitionerSessionDetailScreen`: Client info, session details, notes. Upcoming sessions show Join Session, Mark Completed, Cancel Session buttons with confirmation banners
  - `PractitionerProfileScreen`: Editable fields (bio, experience, certifications, pricing), availability toggle, Session Setup section with navigation to Session Offerings, Save button with confirmation
- **Session Configuration** (Session Offerings):
  - **Store**: `client/data/sessionOfferingsStore.ts` - module-level store with subscribe/notify pattern for offerings CRUD
  - `SessionOfferingsScreen`: List of configured offerings with color-coded type badges, duration, price, edit/delete buttons, and "Add Session Offering" button
  - `AddEditOfferingScreen`: Form matching Book Session styling with session type chips (Healing, Counseling, Spiritual Guidance, Therapy, Nutrition, Financial Guidance), duration selector (15/30/45/60 mins), price stepper (Rs.500-Rs.2500 in Rs.100 steps), optional notes, live preview card, and "Save Offering" button with confirmation
  - **Default Offerings**: Healing 15min Rs.500, Counseling 30min Rs.1200, Therapy 45min Rs.1800
  - **Navigation**: PractitionerProfile → SessionOfferings → AddEditOffering, registered in RootStackNavigator
- **Reused Screens**: Community (CommunityStackNavigator), Resources (ResourcesScreen), Journal (MoodStackNavigator)
- **PractitionerDrawer**: Same animation/layout as user ProfileDrawer. Sections: Session History (Session History, My Reviews), Settings (My Profile, Settings, Support), Sign Out
- **Drawer Sign Out**: Resets navigation back to Login screen
- **Navigation Registration**: PractitionerMain, PractitionerSessionDetail, PractitionerProfile in RootStackNavigator

## External Dependencies

### Core Services
- **Database**: PostgreSQL (configured via `DATABASE_URL` environment variable)
- **Build System**: Expo CLI with Metro bundler

### Key Libraries
- **Navigation**: @react-navigation/native, @react-navigation/bottom-tabs, @react-navigation/native-stack
- **Data Fetching**: @tanstack/react-query
- **Database**: drizzle-orm, pg (PostgreSQL client)
- **Animations**: react-native-reanimated
- **Gestures**: react-native-gesture-handler
- **Fonts**: @expo-google-fonts/nunito

### Environment Variables
- `DATABASE_URL`: PostgreSQL connection string (required for database operations)
- `EXPO_PUBLIC_DOMAIN`: Public domain for API requests
- `REPLIT_DEV_DOMAIN`: Development domain in Replit environment
- `REPLIT_DOMAINS`: Comma-separated allowed domains for CORS

### Development Commands
- `npm run expo:dev`: Start Expo development server
- `npm run server:dev`: Start Express backend in development
- `npm run db:push`: Push schema changes to database
- `npm run lint:fix`: Fix linting issues
- `npm run format`: Format code with Prettier