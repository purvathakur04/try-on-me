# TryOnMe — Virtual Wardrobe & 360° Outfit Studio

A lightweight, interactive virtual fitting room built with HTML, Tailwind CSS, and vanilla JavaScript. Users can sign in, customize a 360° rotating model to match their body shape and size, try on preset outfits, or upload their own clothing photos with automatic background removal.

## 🌐 Live Demo
Visit the live site on GitHub Pages:  
`https://purvathakur04.github.io/try-on-me/`

## ✨ Features
- **Login / Sign-Up Gate**: Sign in or create an account with personal body details (or use **Quick Demo Sign In**).
- **360° Rotating Model (Front & Back View)**: Smooth turntable rotation with a **Spin / Stop** toggle, angle slider (`0°–360°`), and automatic switching between front and back views.
- **Custom Body Figure Scaling**: Supports **Girl** and **Boy** figures that dynamically scale based on height, weight, body shape (`Slim`, `Regular`, `Athletic`, `Hourglass`, `Pear`, `Plus / Curvy`), clothing size (`XS–XXL`), and skin tone.
- **Upload Your Own Outfit**: Upload dress, top, or bottom photos with automatic edge-connected **background removal**, live **Size**, **Move Up/Dn**, and **BG Cutoff** sliders.
- **Wardrobe & Search**: Browse quick-pick preset garments and custom uploads, filter by name or category, and delete uploaded items anytime.
- **Saved Looks**: Save outfit combinations to `localStorage` and revisit them in the **Saved** tab.
- **Mobile-Friendly Bottom Navigation**: Quick switching between **Home**, **Search**, **Saved**, and **Profile**.

## 🛠️ Tech Stack
- **HTML5** & **Inline SVG** (scalable model & garments)
- **Tailwind CSS** (CDN) + custom CSS
- **Vanilla JavaScript** (`localStorage` for persistence, Canvas API for client-side background removal)

## 🚀 Running Locally
1. Clone or download this repository:
   ```bash
   git clone https://github.com/purvathakur04/try-on-me.git
   ```
2. Open the folder and double-click `index.html` to run it directly in your browser.

## 📂 Project Structure
- `index.html` — Main app layout & studio interface
- `style.css` — Custom styling, 3D turntable transitions, and bottom navigation
- `app.js` — Authentication, body scaling, 360° rotation, background removal, wardrobe, and saved looks
- `README.md` — Project overview and documentation