# Pilah - Digital Etiquette Learning Platform

## Project Overview
- **Project Name**: Pilah
- **Type**: Single-page web application (SPA) - Educational game
- **Core Functionality**: A card-sorting game where elementary students learn to categorize digital messages into three etiquette categories: Balas (Reply), Abaikan (Ignore), and Lapor (Report)
- **Target Users**: Elementary school students (ages 6-12) in Indonesia

---

## UI/UX Specification

### Layout Structure

#### Page Sections
1. **Header** - Score display, hearts (lives), and progress indicator
2. **Main Game Area** - Card stack in the center
3. **Drop Zones** - Three color-coded bins at the bottom

#### Responsive Design
- Mobile-first design rendered in a centered smartphone frame on desktop
- Desktop viewport: Full-height container with centered phone frame (max-width: 400px)
- Phone frame: 390px width, 844px height, with notch indicator

### Visual Design

#### Color Palette (Dark Mode Base)
- **Background (Frame)**: `#1a1a2e` - Deep navy
- **Surface**: `#16213e` - Darker navy card background
- **Card Background**: `#0f3460` - Navy blue
- **Text Primary**: `#e8e8e8` - Off-white
- **Text Secondary**: `#a0a0a0` - Muted gray

#### Accent Colors (Pastel)
- **Balas (Reply) - Green**: `#4ade80` (pastel green) with glow `rgba(74, 222, 128, 0.4)`
- **Abaikan (Ignore) - Gray**: `#94a3b8` (cool gray) with glow `rgba(148, 163, 184, 0.3)`
- **Lapor (Report) - Red**: `#f87171` (pastel red) with glow `rgba(248, 113, 113, 0.4)`

#### Typography
- **Font Family**: "Inter", sans-serif (Google Fonts)
- **Heading**: 24px semi-bold
- **Card Text**: 18px medium
- **Button Text**: 14px semi-bold uppercase
- **Body/Feedback**: 14px regular

#### Spacing System
- **Frame Padding**: 16px internal
- **Card Margin**: 12px from bins
- **Button Spacing**: 8px between bins
- **Border Radius**: 16px (cards), 24px (bins), 32px (frame)

#### Visual Effects
- **Card Shadow**: `0 4px 20px rgba(0, 0, 0, 0.3)`
- **Bin Glow on Hover**: Box-shadow with accent color at 40% opacity
- **Frame Border**: 2px subtle border with `#2a2a4a`

### Components

#### 1. Phone Frame Container
- Centered on desktop with dark background
- Notch indicator at top (notch-style cutout or dot)
- Rounded corners (32px radius)

#### 2. Game Header
- Top bar inside phone frame
- Left: Progress counter "X/10"
- Center: Logo "Pilah"
- Right: Hearts (3 heart icons) + Score "X pts"

#### 3. Message Card
- Rounded rectangle (16px radius)
- Contains Indonesian text message
- Draggable with Framer Motion
- Visual feedback on drag (scale up slightly, rotate slightly)
- States: default, dragging, success (green pulse), error (shake)

#### 4. Drop Zone Bins
- Three horizontal bins at bottom
- Each bin has:
  - Icon (Message icon for balas, X icon for abaikan, Flag icon for laporkan)
  - Label text
  - Pastel accent color with glow on hover
- States: idle, hover (glow), active (when card over it)

#### 5. Feedback Overlay
- Appears briefly on correct/incorrect answer
- Success: Green checkmark + "+10 pts" animation
- Error: Red X + explanation text

#### 6. Game Complete Screen
- Shows final score
- "Main Lagi" (Play Again) button
- Celebratory animation

---

## Functionality Specification

### Core Features

#### 1. Card Dragging System
- Cards can be dragged via Framer Motion drag
- Visual feedback during drag (opacity change, scale)
- Cards snap back if not dropped in valid zone
- Cards animate to bin if dropped correctly

#### 2. Game Logic
- **Scoring**: +10 points for correct answer
- **Lives**: Start with 3 hearts, lose 1 for wrong answer
- **Progress**: Track X/10 scenarios completed

#### 3. Feedback System
- **Correct Answer**: 
  - Play subtle success animation (green pulse on card)
  - Show "+10 pts" floating text
  - Auto-advance to next card after 1 second
- **Wrong Answer**:
  - Card shakes animation
  - Show 1-sentence explanation in Indonesian (e.g., "Kamu harus Lapor! Ini bullying.")
  - Remove 1 heart
  - Card returns to stack

#### 4. Game State Management
- Current score (number)
- Remaining hearts (1-3)
- Current card index (0-9)
- List of 10 scenarios (JSON data)

### Sample Scenarios (JSON Data)
```json
[
  { "id": 1, "message": "Halo, tugas kelompok besok jam berapa?", "correct": "balas", "explanation": "Ini pertanyaan aman, kamu bisa balas!" },
  { "id": 2, "message": "Klik link ini untuk menang 1 Miliar rupiah!", "correct": "abaikan", "explanation": "Wah, itu scam! Abaikan saja." },
  { "id": 3, "message": "Kamu jelek banget, mending keluar dari grup aja.", "correct": "lapor", "explanation": "Itu bullying! Laporkan ke dewasa." },
  { "id": 4, "message": "Password Instagram kamu apa? Pengen lihat foto kamu.", "correct": "lapor", "explanation": "Wah, minta data pribadi! Laporkan sekarang!" },
  { "id": 5, "message": "Good morning! Selamat pagi teman-teman!", "correct": "balas", "explanation": "Salam yang baik, bisa dibalas!" },
  { "id": 6, "message": " Aku punya mainan baru, kamu pasti iri!", "correct": "abaikan", "explanation": "Ini sengaja pamer, diabaikan saja." },
  { "id": 7, "message": "Jangan chatan sama dia, dia anak nakal.", "correct": "lapor", "explanation": "Ini fitnah! Laporkan ke guru." },
  { "id": 8, "message": "Meeting kelompok hari ini di perpustakaan.", "correct": "balas", "explanation": "Informasi penting, harus dibalas!" },
  { "id": 9, "message": "Kamu siapa? Kok tiba-tiba add aku?", "correct": "abaikan", "explanation": "Orang asing, lebih baik diabaikan." },
  { "id": 10, "message": "Nomor HP orangtuamu give ke aku dong.", "correct": "lapor", "explanation": "Minta data pribadi! Wajib lapor!" }
]
```

### User Interactions
1. User reads message on card
2. User drags card to one of three bins
3. System validates answer instantly
4. Feedback is displayed
5. Next card appears OR game over when hearts = 0

### Edge Cases
- All hearts lost: Show game over with final score
- All 10 scenarios completed: Show victory screen
- Card dropped outside bins: Card returns to center with no penalty

---

## Acceptance Criteria

### Visual Checkpoints
- [ ] Phone frame is centered on desktop viewport
- [ ] Dark mode base with pastel accents is visible
- [ ] Three bins (green, gray, red) are visible at bottom
- [ ] Card displays Indonesian text clearly
- [ ] Hearts and score displayed in header

### Functional Checkpoints
- [ ] Cards can be dragged with smooth animation
- [ ] Dropping on correct bin shows success feedback
- [ ] Dropping on wrong bin shows shake + explanation
- [ ] Score increases +10 on correct answer
- [ ] Hearts decrease on wrong answer
- [ ] Game ends when hearts = 0
- [ ] Game shows victory after all 10 cards

### Micro-interactions
- [ ] Bins glow on hover
- [ ] Card slightly scales when dragged
- [ ] Smooth transitions between cards