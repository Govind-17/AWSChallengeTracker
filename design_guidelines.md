# AWS Learning Challenge - Mobile Design Guidelines

## Architecture Decisions

### Authentication
**Firebase Anonymous Authentication Required**
- The app requires authentication for cross-device progress syncing via Firebase Firestore
- Use Firebase anonymous authentication (no email/password or SSO needed)
- On first launch, automatically create an anonymous Firebase user
- Store user progress and notes in Firestore under their anonymous user ID
- Profile/Settings screen should include:
  - Option to link account (future enhancement placeholder)
  - App preferences (notifications, daily reminders)
  - Progress export/backup functionality
  - Clear data option (with confirmation)

### Navigation Structure
**Tab Navigation (3 tabs)**
- **Dashboard** (Home icon): Progress overview, weekly curriculum access
- **Resources** (Book icon): AWS documentation links, external learning materials
- **Profile** (User icon): Settings, progress statistics, achievements

Each day detail view is pushed as a modal stack on top of the Dashboard tab.

### Screen Specifications

#### 1. Dashboard Screen
**Purpose:** Central hub for viewing progress and accessing daily curriculum

**Layout:**
- Transparent header with "AWS Challenge" title
- Scrollable main content area
- Top inset: `headerHeight + 24px`, Bottom inset: `tabBarHeight + 24px`

**Components:**
- **Progress Card** (top):
  - Large circular progress indicator showing X/30 days completed
  - Completion percentage text
  - Horizontal progress bar (AWS Orange fill on light grey background)
  - Current streak counter
- **Weekly Accordions** (4 sections):
  - Collapsible sections for Week 1-4
  - Each accordion header shows: week title, days completed (e.g., "5/7"), mini progress bar
  - Expanded view shows 7 day cards in vertical list
  - Day cards display: day number, topic title, checkmark if completed, subtle chevron right
  - Touch target: minimum 60px height per day card
- Visual feedback: Haptic feedback on accordion toggle and day card press

#### 2. Day Detail Screen
**Purpose:** Display learning materials, quiz, and notes for a specific day

**Layout:**
- Non-transparent header with day number and topic title
- Back button (left), bookmark toggle (right)
- Scrollable main content area
- Top inset: `16px`, Bottom inset: `insets.bottom + 80px` (for floating action button)

**Components:**
- **Learning Section:**
  - Topic overview card with AWS icon
  - Learning objectives (bulleted list with checkmarks)
  - Key concepts in expandable cards (AWS Light Blue headers)
  - External resource links (clickable chips with external link icons)
- **Quiz Section:**
  - "Test Your Knowledge" header
  - 5 multiple-choice questions
  - Question cards with radio button options
  - Submit button (AWS Orange, full-width, 52px height)
  - Instant feedback: green success banner for correct, red error for incorrect
  - Score display after completion
- **Notes Section:**
  - "My Notes" header with pencil icon
  - Auto-saving text input (multiline, 200px minimum height)
  - Character count indicator
  - Last saved timestamp

**Floating Element:**
- Complete Day button (bottom-right corner, 64px diameter circular FAB)
- AWS Orange background, white checkmark icon
- Drop shadow: `{width: 0, height: 2, opacity: 0.10, radius: 2}`
- Position: `bottom: tabBarHeight + 16px, right: 16px`
- Haptic feedback on press

#### 3. Resources Screen
**Purpose:** Quick access to AWS documentation and external learning materials

**Layout:**
- Default header with "Resources" title
- Scrollable list
- Top inset: `16px`, Bottom inset: `tabBarHeight + 16px`

**Components:**
- Resource cards organized by category
- Each card: icon, title, description, external link icon
- Categories: AWS Documentation, Practice Labs, Community Forums, Certification Prep

#### 4. Profile Screen
**Purpose:** User statistics, settings, and app preferences

**Layout:**
- Transparent header with "Profile" title
- Scrollable main content area
- Top inset: `headerHeight + 24px`, Bottom inset: `tabBarHeight + 16px`

**Components:**
- Statistics card: total days completed, current streak, quiz average
- Settings sections:
  - Notifications toggle
  - Daily reminder time picker
  - Theme preference (future)
  - Clear progress (with double confirmation alert)
- About section: app version, privacy policy link

## Design System

### Color Palette
- **Primary (AWS Orange):** `#FF9900` - CTAs, progress fills, active states
- **Secondary (AWS Dark Blue):** `#232F3E` - Headers, important text
- **Accent (AWS Light Blue):** `#146EB4` - Links, secondary actions, section headers
- **Success:** `#16A34A` - Checkmarks, completed states, correct answers
- **Error:** `#DC2626` - Incorrect quiz answers, validation errors
- **Background:** `#F8FAFC` - Screen background, card backgrounds
- **Surface:** `#FFFFFF` - Card surfaces
- **Text Primary:** `#1E293B` - Body text
- **Text Secondary:** `#64748B` - Supporting text, metadata
- **Border:** `#E2E8F0` - Card borders, dividers

### Typography
- **System Fonts:** SF Pro Display (iOS), Roboto (Android)
- **Heading 1:** 32px, Bold, AWS Dark Blue, 1.2 line height
- **Heading 2:** 24px, Semibold, AWS Dark Blue, 1.3 line height
- **Heading 3:** 18px, Semibold, Text Primary, 1.4 line height
- **Body:** 16px, Regular, Text Primary, 1.5 line height
- **Small Text:** 14px, Regular, Text Secondary, 1.4 line height
- **Button Text:** 16px, Semibold, 1.2 line height

### Spacing Scale
- **xs:** 4px
- **sm:** 8px
- **md:** 16px
- **lg:** 24px
- **xl:** 32px

### Visual Design Principles
- **Cards:** White background, 12px border radius, 1px border (#E2E8F0), no shadow unless floating
- **Touch Targets:** Minimum 44px height, prefer 52-60px for primary actions
- **Icons:** Use Feather icons from @expo/vector-icons, 24px default size
- **Progress Indicators:** Rounded ends (borderRadius: 999px), 8px height for bars
- **Buttons:** 
  - Primary: AWS Orange background, white text, 12px border radius, 52px height
  - Secondary: White background, AWS Light Blue border, AWS Light Blue text
  - All buttons: Opacity 0.7 when pressed (visual feedback)
- **Accordions:** Smooth expand/collapse animation (300ms ease-in-out)
- **Checkmarks:** Success green, 20px circular background, white check icon
- **Quiz Feedback:** Full-width banner, 8px border radius, 48px height, icon + text

### Interaction Design
- All touchable elements provide haptic feedback (light impact on iOS, subtle vibration on Android)
- Accordion toggle: Rotate chevron icon 180° on expand
- Day card press: Scale animation (0.98 scale for 100ms)
- Complete button: Success haptic + scale animation + checkmark icon change
- Quiz submit: Disable button during grading, show loading spinner
- Notes: Debounced auto-save (500ms after last keystroke), show saving indicator

### Accessibility
- All interactive elements meet WCAG 2.1 AA contrast ratio (4.5:1 minimum)
- Touch targets minimum 44x44px
- Screen reader labels for all icons and interactive elements
- Focus indicators visible for users navigating with external keyboards
- Support for system font scaling (respect user's text size preferences)

### Required Assets
**None.** Use system icons exclusively from Feather icon set:
- Navigation: home, book, user
- Actions: check, chevron-right, chevron-down, bookmark, external-link, edit-3
- Status: check-circle, x-circle, alert-circle
- Misc: calendar, clock, award, trending-up