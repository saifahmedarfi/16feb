# 💘 Will You Be My Valentine? - Interactive Website

A playful and romantic Valentine's Day interactive experience built with HTML, CSS, and vanilla JavaScript.

## ✨ Features

### Landing Page
- **Playful NO Button**: The NO button runs away when you try to click it (desktop only)
- **Romantic YES Reveal**: Beautiful confetti animation and heart burst when YES is clicked
- **Teasing Messages**: Encouraging messages appear as you chase the NO button

### Main Content Sections

1. **💕 Reasons Why I Love You**
   - Interactive carousel with 10 heartfelt reasons
   - Smooth transitions and beautiful icons

2. **🎮 Catch My Heart Game**
   - Fun mini-game where you catch falling hearts
   - 30-second gameplay with score tracking
   - Touch and mouse support

3. **📖 Our Love Story Timeline**
   - Beautiful vertical timeline with key moments
   - Scroll-reveal animations
   - Responsive design for mobile and desktop

4. **📸 Memory Gallery**
   - Photo grid with lightbox viewer
   - Click any photo to view in full screen
   - Placeholder images ready for your photos

5. **💌 Secret Note Vault**
   - Hidden romantic message
   - Smooth reveal animation
   - Personal love letter

## 🎨 Design

- **Color Palette**: Charcoal grey, soft white, and dusty pink
- **Typography**: Playfair Display (headings) + Poppins (body)
- **Animations**: Smooth CSS transitions and keyframe animations
- **Responsive**: Works beautifully on mobile, tablet, and desktop

## 🚀 How to Run

### Option 1: Python HTTP Server (Recommended)
```bash
# Navigate to project directory
cd path/to/project

# Start server
python -m http.server 8000

# Open in browser
# Visit: http://localhost:8000
```

### Option 2: Node.js HTTP Server
```bash
# Install http-server globally (one time)
npm install -g http-server

# Start server
http-server -p 8000

# Visit: http://localhost:8000
```

### Option 3: Live Server (VS Code)
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

### Option 4: Direct File Opening
Simply double-click `index.html` to open in your default browser.

## 📁 Project Structure

```
valentine-website/
├── index.html          # Main HTML structure
├── style.css           # All styles and animations
├── main.js             # Interactive functionality
└── README.md           # This file
```

## 🎯 Customization Guide

### Add Your Own Photos
Replace the photo placeholders in the gallery section:
1. Add your images to the project folder
2. In `index.html`, find the gallery section
3. Replace `<div class="photo-placeholder">📷</div>` with `<img src="your-photo.jpg" alt="Description">`

### Customize Messages
- **Reasons**: Edit the `reasons` array in `main.js`
- **Timeline**: Modify timeline items in `index.html`
- **Secret Note**: Edit the secret note content in `index.html`

### Change Colors
Update CSS variables in `style.css`:
```css
:root {
    --charcoal: #2d2d2d;
    --soft-white: #fafafa;
    --dusty-pink: #e8b4b8;
    --pink-accent: #ff9eb5;
    --dark-pink: #d47a8a;
}
```

## 🌐 Deploy to GitHub Pages

1. **Create GitHub Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Valentine's website"
   git branch -M main
   git remote add origin https://github.com/yourusername/valentine.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to repository Settings
   - Navigate to Pages section
   - Select "Deploy from main branch"
   - Wait a few minutes
   - Your site will be live at: `https://yourusername.github.io/valentine/`

## 💡 Tips

- **Mobile Experience**: The NO button stays in place on mobile for better UX
- **Game Controls**: Use mouse on desktop, touch on mobile
- **Smooth Scrolling**: Click navigation links for smooth section transitions
- **Lightbox**: Click any photo in the gallery to view full screen

## 🎁 Easter Eggs

- The NO button gets more desperate messages after multiple attempts
- The YES button pulses to draw attention
- Confetti colors match the romantic theme
- Timeline items fade in as you scroll

## 📱 Browser Compatibility

- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🛠️ Technologies Used

- HTML5
- CSS3 (Animations, Flexbox, Grid)
- Vanilla JavaScript (ES6+)
- Google Fonts (Playfair Display, Poppins)
- Canvas API (for game)
- Intersection Observer API (for scroll animations)

## 📝 License

This is a personal romantic project. Feel free to use it for your own Valentine! ❤️

## 💝 Credits

Created with love for that special someone.

---

**Made with 💗 for Valentine's Day 2026**
