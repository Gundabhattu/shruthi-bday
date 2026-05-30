# 🎂 Happy 22nd Birthday Shruthi! ✨

A stunning, aesthetic, premium birthday website built for Shruthi's 22nd birthday celebration. This website is a beautiful blend of modern design, smooth animations, and heartfelt emotions.

## 🌟 Features

### 1. **Hero Section**
- Full-screen landing page with animated text
- Dreamy particle effects with floating hearts and stars
- Smooth scroll animation button
- Music toggle button
- Beautiful gradient background

### 2. **Our Journey Timeline**
- Interactive vertical timeline of friendship memories
- Animated aesthetic cards with emoji indicators
- Expandable memory descriptions
- Cinematic transitions and hover effects

### 3. **Why You're Amazing**
- Animated card carousel showcasing reasons
- Floating effects on hover
- Beautiful pastel color gradients
- Interactive hover animations

### 4. **Friendship Wrapped**
- Spotify Wrapped inspired design
- Animated counters with statistics
- Special moments highlights
- Friendship statistics dashboard

### 5. **Open When Letters**
- Interactive envelope-style cards
- Modal popup system for emotional letters
- Letters for different moods and situations
- Beautiful glowing effects

### 6. **Memory Gallery**
- Masonry/polaroid style photo grid
- Hover animations and lightbox preview
- Aesthetic captions
- Floating photo effects

### 7. **Friendship Quiz**
- Interactive quiz with fun questions
- Progress bar animation
- Results screen with celebration
- Playful UI design

### 8. **Birthday Letter**
- Emotional handwritten letter section
- Line-by-line animation effect
- Elegant paper-like UI
- Floating petals animation

### 9. **Voice Notes & Video Wishes**
- Beautiful message cards from loved ones
- Play button animations
- Wave effects when playing
- Different message types (audio/video)

### 10. **Final Surprise**
- Confetti animation
- Cinematic ending with glowing text
- Heart burst animations
- Call-to-action buttons

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Language**: TypeScript
- **Fonts**: Google Fonts (Playfair Display, Poppins, Cormorant Garamond)

## 🎨 Design Features

- **Soft Feminine Aesthetic**: Luxury pastel color palette (blush pink, lavender, cream, rose gold)
- **Glassmorphism**: Modern glass-effect UI components
- **Smooth Animations**: Scroll-triggered animations and transitions
- **Responsive Design**: Fully mobile and desktop compatible
- **Sparkle & Glow Effects**: Subtle glowing borders and shadow effects
- **Dreamy Gradients**: Beautiful gradient backgrounds throughout
- **Premium Typography**: Elegant fonts and text hierarchy

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd shruthi-birthday
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and go to:
```
http://localhost:3000
```

## 📦 Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
shruthi-birthday/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Main page
│   │   └── globals.css         # Global styles
│   └── components/
│       ├── Navbar.tsx          # Navigation bar
│       ├── FloatingElements.tsx # Floating particles
│       └── sections/
│           ├── Hero.tsx        # Hero section
│           ├── Journey.tsx     # Timeline
│           ├── WhyYouAmazing.tsx
│           ├── SpotifyWrapped.tsx
│           ├── OpenWhenLetters.tsx
│           ├── MemoryGallery.tsx
│           ├── FriendshipQuiz.tsx
│           ├── BirthdayLetter.tsx
│           ├── VoiceNotes.tsx
│           └── FinalSurprise.tsx
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
└── .gitignore
```

## 🎨 Color Palette

- **Blush Pink**: `#FFB6C1`
- **Rose Gold**: `#B76E79`
- **Soft Lavender**: `#E6D5E8`
- **Cream**: `#FFF8F3`
- **Pale Rose**: `#F5E6E8`
- **Light Mauve**: `#DCC9D6`

## 🎬 Customization Guide

### Change Colors
Edit `tailwind.config.js` to modify the color palette:
```js
colors: {
  'blush-pink': '#FFB6C1',
  'rose-gold': '#B76E79',
  // ... add more colors
}
```

### Edit Content
Each section component contains customizable text and data. Open the specific component file and modify:
- Memories in `Journey.tsx`
- Reasons in `WhyYouAmazing.tsx`
- Quiz questions in `FriendshipQuiz.tsx`
- Letter content in `BirthdayLetter.tsx`
- Voice messages in `VoiceNotes.tsx`

### Add Images
Replace emoji placeholders with actual images:
1. Add images to `public/` folder
2. Update component imports
3. Use Next.js `Image` component for optimization

### Enable Music
To add background music:
1. Add audio file to `public/` folder
2. Implement audio playback in `Hero.tsx` music toggle
3. Use HTML5 audio API

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Mobile devices (320px and up)
- Tablets (768px and up)
- Desktop (1024px and up)

## 🔧 Advanced Features

### Scroll Animations
Uses `framer-motion`'s `whileInView` prop for scroll-triggered animations

### Interactive Modals
`AnimatePresence` component handles modal animations smoothly

### Custom Cursor
Ready for custom cursor implementation (add CSS in globals.css)

### Loading Screen
Can be added by implementing a loading component in layout.tsx

## 💡 Tips for Best Experience

1. **Performance**: The website uses lazy loading and optimized animations
2. **Accessibility**: All interactive elements have proper hover states
3. **SEO**: Meta tags and semantic HTML included
4. **Mobile First**: Design prioritizes mobile experience

## 🎁 Making it More Personal

To make this website even more special:

1. **Add Real Photos**: Replace emoji placeholders in MemoryGallery
2. **Record Voice Messages**: Add actual audio files in VoiceNotes
3. **Customize Colors**: Choose colors that match Shruthi's favorites
4. **Edit All Text**: Make every message deeply personal
5. **Add Music**: Include a song that means something to you both

## 📞 Support & Questions

If you need help customizing or have questions, refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

## 💖 Made with Love

This birthday website is a labor of love, created to celebrate the amazing friendship and make Shruthi's 22nd birthday unforgettable. Every animation, color, and word has been carefully chosen to convey warmth, affection, and appreciation.

Happy Birthday, Shruthi! ✨🎂💗

---

**Created**: May 28, 2026
**For**: Shruthi's 22nd Birthday
**Made with**: Love, Code, and Creativity 💖
