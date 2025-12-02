# AWS 30-Day Learning Challenge App

## Overview
A native mobile app built with Expo for tracking a 30-Day AWS Learning Challenge. The app features a structured 4-week curriculum covering AWS fundamentals through advanced topics, with each day containing learning materials, quizzes, and note-taking capabilities.

## Current State
- **Version**: 1.0.0
- **Status**: MVP Complete
- **Platform**: iOS, Android, and Web (via Expo)

## Project Architecture

### Directory Structure
```
├── App.tsx                    # Root component with navigation
├── app.json                   # Expo configuration
├── data/
│   └── curriculum.ts          # 30-day AWS curriculum content
├── utils/
│   └── storage.ts             # AsyncStorage utilities for persistence
├── navigation/
│   ├── MainTabNavigator.tsx   # Bottom tab navigation (Dashboard, Resources, Profile)
│   ├── DashboardStackNavigator.tsx
│   ├── ResourcesStackNavigator.tsx
│   └── ProfileStackNavigator.tsx
├── screens/
│   ├── DashboardScreen.tsx    # Main progress view with weekly accordions
│   ├── DayDetailScreen.tsx    # Individual day content, quiz, and notes
│   ├── ResourcesScreen.tsx    # Curated AWS learning resources
│   └── ProfileScreen.tsx      # User stats and settings
├── components/
│   ├── HeaderTitle.tsx        # Custom header with app icon
│   ├── ErrorBoundary.tsx      # Error handling wrapper
│   ├── ErrorFallback.tsx      # Error state UI
│   └── [other shared components]
└── constants/
    └── theme.ts               # AWS-branded colors and design tokens
```

### Key Features
1. **Dashboard**: Progress overview with circular progress indicator, streak counter, and collapsible weekly accordions
2. **Day Detail**: Learning objectives, expandable concept cards, resource links, multiple-choice quizzes with instant feedback, and auto-saving notes
3. **Resources**: Curated collection of official AWS documentation, tutorials, and community links
4. **Profile**: Statistics dashboard, progress milestones, settings (notifications, clear data)

### Data Persistence
- Uses `@react-native-async-storage/async-storage` for local data storage
- Stores: progress (completed days, streak), notes, quiz scores, bookmarks
- Auto-saves notes with 500ms debounce

### Design System (AWS-Branded)
- **Primary**: #FF9900 (AWS Orange)
- **Secondary**: #232F3E (AWS Dark Blue)
- **Accent**: #146EB4 (AWS Light Blue)
- **Success**: #16A34A (Green)
- **Error**: #DC2626 (Red)
- **Background**: #F8FAFC (Light Grey)

## User Preferences
- Haptic feedback on all interactive elements
- Smooth animations for accordions and card presses
- Mobile-first responsive design with 44px minimum touch targets

## Recent Changes
- **Dec 2024**: Initial MVP release with complete 30-day curriculum
- Implemented progress tracking with streak counting
- Added quiz system with instant feedback and score persistence
- Created auto-saving notes feature
- Built resources section with official AWS documentation links

## Development Notes
- Run with `npm run dev` to start Expo development server
- Test on physical device using Expo Go (scan QR code)
- Web version available but optimized for mobile experience
