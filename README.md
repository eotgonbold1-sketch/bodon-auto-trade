# Tank Luxury - Premium Auto Trade Landing Page

A premium, "Rugged Luxury" landing page for custom-tuned Tank vehicles featuring immersive animations and a sophisticated dark theme.

## 🚗 Features

- **Immersive Hero Slider**: Full-screen carousel with smooth crossfade animations and floating car effects
- **Glassmorphism Navbar**: Fixed navigation with backdrop blur and responsive mobile menu
- **Parallax Performance Section**: Scroll-based animations showcasing vehicle specifications
- **Luxury Vehicle Grid**: Interactive grid with hover effects and detailed vehicle information
- **Premium Design System**: Deep dark mode with gunmetal and gold accents

## 🛠️ Tech Stack

- **React 18** - Component-based UI framework
- **Tailwind CSS** - Utility-first styling with custom design system
- **Framer Motion** - Advanced animations and scroll-based effects
- **Lucide React** - Premium icon library

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm start
   ```

3. **Open your browser** and navigate to `http://localhost:3000`

## 📱 Vehicle Collection

The site showcases four premium Tank vehicles:

- **Tuned Tank 300** - 450 HP, Custom Off-Road Performance
- **Custom Tank 400** - 520 HP, Adaptive Air Suspension  
- **Armored Tank 500** - 600 HP, Military Grade Protection
- **V8 Tank 700** - 750 HP, Racing-Grade Performance

## 🎨 Design Features

### Color Palette
- **Obsidian** (#0a0a0a) - Primary background
- **Charcoal** (#1a1a1a) - Secondary background
- **Gunmetal** (#2c3e50) - UI elements
- **Gold** (#f59e0b) - Accent color
- **Amber** (#fbbf24) - Secondary accent

### Typography
- **Primary**: Inter (clean, modern sans-serif)
- **Secondary**: Montserrat (bold headings)
- **Letter Spacing**: Generous tracking for luxury feel

### Animations
- **Hero Slider**: Crossfade morphing with staggered text animations
- **Parallax Scrolling**: Multi-layer scroll effects
- **Hover States**: Scale and glow effects on interactive elements
- **Floating Effects**: Subtle breathing animations on vehicles

## 📁 Project Structure

```
src/
├── components/
│   ├── HeroSlider.jsx      # Immersive carousel with Framer Motion
│   ├── Navbar.jsx          # Glassmorphism navigation
│   ├── ParallaxSpecs.jsx   # Performance section with parallax
│   └── VehicleGrid.jsx     # Luxury vehicle showcase
├── data/
│   └── vehicles.js         # Mock vehicle data
├── App.jsx                 # Main application component
├── index.css              # Global styles and Tailwind imports
└── index.js               # React entry point
```

## 🎯 Key Components

### HeroSlider
- Auto-playing carousel with manual controls
- Crossfade background transitions
- Floating car animations
- Staggered text animations
- Slide indicators and play/pause controls

### ParallaxSpecs
- Scroll-based parallax effects
- Performance statistics cards
- Fleet comparison table
- Animated grid backgrounds

### VehicleGrid
- Responsive vehicle cards
- Hover scale effects
- Feature lists with icons
- Quick specifications display

## 🔧 Customization

### Adding New Vehicles
Edit `src/data/vehicles.js` to add new vehicles:

```javascript
{
  id: 5,
  name: "Custom Tank Model",
  model: "Tank X",
  edition: "Special Edition",
  image: "image-url",
  specs: {
    horsepower: 600,
    torque: 700,
    // ... other specs
  },
  features: ["Feature 1", "Feature 2"],
  price: "$150,000"
}
```

### Customizing Colors
Modify `tailwind.config.js` to update the color palette:

```javascript
theme: {
  extend: {
    colors: {
      'obsidian': '#0a0a0a',
      'gold': '#f59e0b',
      // ... custom colors
    }
  }
}
```

## 📱 Responsive Design

- **Mobile**: < 768px - Stacked layouts, mobile menu
- **Tablet**: 768px - 1024px - Medium grids, adjusted spacing
- **Desktop**: > 1024px - Full layouts, hover effects

## 🚀 Performance

- **Optimized Images**: Using Unsplash with proper sizing
- **Lazy Loading**: Components load as they enter viewport
- **Smooth Animations**: Hardware-accelerated transforms
- **Minimal Bundle**: Tree-shaken dependencies

## 📄 License

This project is for demonstration purposes. Images are from Unsplash and vehicles are fictional representations.

---

Built with ❤️ using React, Tailwind CSS, and Framer Motion
