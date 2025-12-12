# Design Guidelines: Barcode & QR Scanner Mobile App

## Architecture Decisions

### Authentication
**No Auth Required** - This is a utility app focused on scanning barcodes. No user accounts, sign-in, or backend sync needed. The app operates as a single-user, local-first tool.

### Navigation
**Stack Navigation** - The app uses a simple linear navigation flow:
- **ScannerScreen** (default/home) → **ResultScreen** (modal-like presentation)
- No tab bar needed - this is a single-purpose utility app
- ResultScreen should present modally with a slide-up transition from bottom
- "Scan Again" action dismisses the ResultScreen and returns to the scanner

---

## Screen Specifications

### 1. ScannerScreen (Home)
**Purpose:** Full-screen live camera view for continuous barcode scanning

**Layout:**
- **No header** - Truly full-screen camera experience
- **Camera View:** Fills entire screen edge-to-edge (100% width/height)
- **Overlay Elements:**
  - Semi-transparent scanning frame/reticle in center (optional visual guide)
  - Minimal text hint at bottom: "Point camera at barcode" (white text with subtle shadow for visibility)
  - Top inset: `insets.top + 16px` for any status messages
  - Bottom inset: `insets.bottom + 24px` for hint text
- **Floating Elements:** None required on scanner screen (keep it minimal)

**Interaction:**
- Continuous automatic detection - no manual capture button needed
- Haptic vibration feedback on successful scan
- Immediate transition to ResultScreen upon detection

---

### 2. ResultScreen
**Purpose:** Display scanned barcode content with action buttons

**Layout:**
- **Header:** Transparent background with left close button ("✕" icon)
  - Header height: 44px (iOS standard)
  - Left button: Close icon to dismiss and return to scanner
  - Top inset: `insets.top`
- **Main Content Area:** Scrollable (in case of long barcode data)
  - Centered card with scan result
  - Top inset: `headerHeight + 32px`
  - Bottom inset: `insets.bottom + 24px`

**Result Card:**
- **Container:**
  - Background: White (light mode) / #1C1C1E (dark mode)
  - Border radius: 16px
  - Padding: 24px
  - Shadow (light mode only):
    - shadowOffset: {width: 0, height: 4}
    - shadowOpacity: 0.12
    - shadowRadius: 12
    - elevation: 8 (Android)
  - Maximum width: 90% of screen
  - Centered horizontally

- **Content Layout (vertical stack):**
  1. **Barcode Type Label**
     - Small uppercase text (12px, 600 weight)
     - Color: #8E8E93 (secondary text)
     - Margin bottom: 8px
  
  2. **Scanned Content**
     - Large readable text (18px, regular weight)
     - Color: #000000 (light) / #FFFFFF (dark)
     - Word wrap enabled
     - Margin bottom: 24px
  
  3. **Action Buttons (horizontal row with equal spacing):**
     - **Copy** - Icon: clipboard, Color: #007AFF
     - **Share** - Icon: share, Color: #007AFF  
     - **Open URL** - Icon: external-link, Color: #007AFF (only if valid URL detected)
     - Each button: 44px height, rounded corners (8px), transparent background with border
     - Pressed state: Background #007AFF with 10% opacity
     - Icon size: 20px
     - Text: 14px, 500 weight
     - Gap between buttons: 12px

  4. **Scan Again Button**
     - Full width
     - Height: 50px
     - Border radius: 12px
     - Background: #007AFF
     - Text: White, 16px, 600 weight
     - Margin top: 16px
     - Pressed state: Background #0051D5
     - Shadow:
       - shadowOffset: {width: 0, height: 2}
       - shadowOpacity: 0.15
       - shadowRadius: 4

**Animations:**
- Slide up from bottom on entry (300ms ease-out)
- Fade in card content (200ms delay, 300ms duration)
- Slide down on exit (250ms ease-in)

---

### 3. Permission Request Screen (if camera denied)
**Purpose:** Friendly UI when camera permission is denied

**Layout:**
- Centered content container
- Icon: Camera with slash (large, 64px)
- Title: "Camera Access Required" (24px, bold)
- Message: "This app needs camera access to scan barcodes" (16px, regular)
- Action Button: "Open Settings" (primary button style, opens device settings)
- Secondary text: "You can enable camera access in your device settings" (14px, gray)

---

## Design System

### Color Palette
**Light Mode:**
- Background: #FFFFFF
- Card Background: #FFFFFF
- Primary: #007AFF
- Success: #34C759
- Accent: #FF9500
- Text Primary: #000000
- Text Secondary: #8E8E93
- Border: #C6C6C8

**Dark Mode:**
- Background: #000000
- Card Background: #1C1C1E
- Primary: #0A84FF
- Success: #30D158
- Accent: #FF9F0A
- Text Primary: #FFFFFF
- Text Secondary: #98989D
- Border: #38383A

### Typography
- **Font Family:** System default (SF Pro on iOS, Roboto on Android)
- **Sizes:**
  - Large Title: 24px, bold
  - Body: 18px, regular
  - Button: 16px, semibold (600)
  - Caption: 14px, regular
  - Label: 12px, semibold (600), uppercase

### Spacing Scale
- xs: 4px
- sm: 8px
- md: 12px
- lg: 16px
- xl: 24px
- xxl: 32px

### Border Radius
- Small (buttons): 8px
- Medium (cards): 16px
- Large (bottom sheet): 20px

### Visual Feedback
- All touchable elements must have visual feedback
- Buttons: Reduce opacity to 0.6 on press OR change background color
- Haptic feedback on scan success (medium impact)
- Smooth transitions: Use 250-300ms duration with ease curves

### Icons
- Use Feather icons from @expo/vector-icons
- Icon size: 20-24px for buttons, 64px for empty states
- Icon color: Match primary button color (#007AFF)

### Shadows (Light Mode Only)
- **Cards:** shadowOffset {width: 0, height: 4}, shadowOpacity: 0.12, shadowRadius: 12
- **Floating Buttons:** shadowOffset {width: 0, height: 2}, shadowOpacity: 0.10, shadowRadius: 2

### Accessibility
- Minimum touch target: 44x44px (iOS HIG)
- Sufficient color contrast (WCAG AA minimum)
- Support dynamic type scaling
- Provide alternative text for icons

### Camera Overlay Design
- **Scanning Frame (Optional):**
  - White border with rounded corners
  - Size: 250x250px (square for QR) or adaptive for other formats
  - Border width: 3px
  - Slight pulsing animation (opacity 0.7-1.0, 2s duration)
- **Hint Text:** "Point camera at barcode"
  - White text with text shadow for visibility
  - Position: Bottom center, 80px from bottom edge