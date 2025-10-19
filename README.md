# 🎨 Dynamic LinkTree

> A feature-rich, interactive link-in-bio solution with 8 stunning themes, gesture controls, and hidden easter eggs.

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://yashwanth9394.github.io/linktree)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Themes](https://img.shields.io/badge/themes-8-purple.svg)](#themes)

---

## ✨ Features

### 🎭 Multiple Themes
- **8 Professionally Designed Themes** - Each with unique styling and personality
- **Theme Persistence** - Your selection is automatically saved
- **Smooth Transitions** - Elegant fade effects between theme switches

### 🎮 Interactive Controls
- **🥚 Hidden Easter Egg** - Find the golden egg at the bottom for surprise theme switching
- **👆 Swipe Navigation** - Swipe left/right or drag to cycle through themes
- **💾 Auto-Save** - All preferences stored in localStorage

### 🎨 Theme Showcase

| Theme | Description | Special Features |
|-------|-------------|------------------|
| **Soothing** | Clean, minimalist design | Calming pastel colors |
| **Galaxy** | Cosmic space aesthetics | Animated stars background |
| **Aurora** | Northern lights vibes | Vibrant gradient effects |
| **Dawn** | Warm sunrise palette | Soft morning colors |
| **PolySleek** | Modern geometric | Animated particle system |
| **PaperBold** | Bold paper texture | High contrast design |
| **Minceraft** | Minecraft-inspired | Custom pixel fonts, animated dirt background |
| **Bean Soup** | Earthy, warm tones | Neon tube font effects |

### 📱 Responsive Design
- Fully mobile-optimized
- Touch and mouse gesture support
- Works seamlessly on all screen sizes

---

## 🚀 Quick Start

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Yashwanth9394/linktree.git
   cd linktree
   ```

2. **Open in browser**
   ```bash
   open index.html
   ```

That's it! No build process, no dependencies, just pure HTML/CSS/JavaScript.

---

## 🎯 Usage

### Customizing Your Profile

Edit `index.html` to personalize your LinkTree:

```html
<!-- Profile Section -->
<img src="your-photo.jpg" alt="Your Name" class="avatar">
<h1 class="name">Your Name</h1>
<p class="bio">Design • Code • Create | Your tagline here</p>
```

### Adding Links

```html
<a href="https://your-link.com" class="link-button" target="_blank">
    <i class="fas fa-icon-name"></i>
    <span>Link Title</span>
</a>
```

> **Tip:** Find icons at [Font Awesome](https://fontawesome.com/icons)

### Social Media Icons

```html
<a href="https://twitter.com/username" target="_blank" class="social-icon">
    <i class="fab fa-twitter"></i>
</a>
```

---

## 🎨 Theme System

### Switching Themes

**Method 1:** Use the theme menu (top-right corner)  
**Method 2:** Swipe left/right on the page  
**Method 3:** Click the hidden golden egg at the bottom for a random theme

### Theme Structure

Each theme consists of:
- `skeleton-auto.css` - Core layout and typography
- `brands.css` - Button and brand-specific styles
- `animations.css` - Animation effects
- `share.button.css` - Social share button styles

---

## 🛠️ Technical Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Storage:** localStorage API for persistence
- **Icons:** Font Awesome 6.4.0
- **Fonts:** Google Fonts (Roboto, Karla)
- **Animation Libraries:** 
  - Particles.js (PolySleek theme)
  - Custom CSS animations

---

## 📂 Project Structure

```
linktree/
├── index.html              # Main HTML file
├── style.css               # Global styles and layout
├── script.js               # Theme logic, easter egg, gestures
├── README.md              # Documentation
└── themes/
    ├── soothing/          # Minimalist theme
    ├── galaxy/            # Space theme with stars
    ├── aurora/            # Northern lights theme
    ├── dawn/              # Sunrise theme
    ├── polysleek/         # Geometric particle theme
    ├── paperbold/         # Paper texture theme
    ├── minceraft/         # Minecraft-inspired theme
    │   ├── extra/
    │   │   └── custom-assets/
    │   │       ├── mctitle.ttf
    │   │       └── mctxt.ttf
    │   └── background.jpg
    └── bean-soup/         # Earthy neon theme
        └── extra/
            └── custom-assets/
                └── [font files]
```

---

## 🌐 Deployment

### GitHub Pages

1. Go to repository **Settings** → **Pages**
2. Select **main** branch
3. Your site will be live at `https://yourusername.github.io/linktree`

### Other Platforms

| Platform | Deployment |
|----------|------------|
| **Netlify** | Drag & drop the folder |
| **Vercel** | Connect GitHub repo |
| **Cloudflare Pages** | Connect via Git |
| **Traditional Hosting** | Upload via FTP |

---

## 🎮 Hidden Features

### Easter Egg
Look for a small golden egg icon at the bottom of the page. Click it to:
- See a satisfying crack animation
- Switch to a random theme
- Watch the egg relocate to a new position

### Gesture Controls
- **Desktop:** Click and drag left/right
- **Mobile:** Swipe left/right
- Circular navigation through all 8 themes

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Add new themes
- Improve animations
- Fix bugs
- Enhance documentation

---

## 📜 Credits

### Themes
- **Soothing & PaperBold** - [nekosheen](https://github.com/nekosheen)
- **Galaxy, Aurora, Dawn, PolySleek** - [LinkStackOrg](https://github.com/LinkStackOrg)
- **Minceraft** - [LinkStackOrg/minceraft](https://github.com/linkstackorg/minceraft)
- **Bean Soup** - [LinkStackOrg/bean-soup](https://github.com/linkstackorg/bean-soup)

### Libraries
- [Font Awesome](https://fontawesome.com) - Icons
- [Particles.js](https://vincentgarreau.com/particles.js/) - PolySleek animation
- [Google Fonts](https://fonts.google.com) - Typography

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🔗 Links

- **Live Demo:** [yashwanth9394.github.io/linktree](https://yashwanth9394.github.io/linktree)
- **Report Bug:** [Create an issue](https://github.com/Yashwanth9394/linktree/issues)
- **Request Feature:** [Open a discussion](https://github.com/Yashwanth9394/linktree/discussions)

---

<div align="center">

**Made with ❤️ and ☕**

*If you found this helpful, consider giving it a ⭐*

</div>
