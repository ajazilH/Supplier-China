# Sino Source - AI Chinese Supplier Finder

Sino Source is a state-of-the-art, premium Single Page Application (SPA) designed to help import businesses find, filter, map, and contact high-quality suppliers in China. It features a dark luxury aesthetic, interactive canvas animations, detailed factory scoring, and AI-driven match analysis.

---

## 🎨 Key Features

1. **Dark Premium UI & Smooth Animations**:
   - Deep navy and black backgrounds with harmonic cyan, pink, gold, and teal accents.
   - Elegant glassmorphism cards and hover glow borders.
   - Dynamic canvas particle background.

2. **Smart Search Layer & AI Sourcing Insights**:
   - Dynamic 3-item autocomplete dropdown with category icons.
   - Real-time **AI Sourcing Match Insight** banner explaining why the current search query matched specific factories and what to watch out for in terms of quality control.
   - Horizontal scrolling trending search pills.

3. **Advanced Filters & Factory Mapping**:
   - Live range sliders for Price (USD), MOQ, and Lead Time.
   - Filters for certifications (CE, FDA, RoHS, ISO9001, OEKO-TEX), minimum ratings, and region/province.
   - Interactive stylized **SVG China Map View** featuring category-colored glowing pins indicating factory coordinates. Clicks pop up a supplier mini-card directly linked to details.

4. **Detailed Scorecard & Sentiment Analysis**:
   - Mobile-first bottom sheet detail drawer that scales gracefully into a desktop modal.
   - Custom-rendered **Radar Chart** displaying 6 dimensions of supplier competence (Quality, Price, Communication, Delivery Speed, Flexibility, Trustworthiness).
   - Star breakdown and AI Sentiment Summary detailing overall customer reviews.

5. **AI Inquiry Builder & Chatbot**:
   - Integrated **AI Sourcing Assistant** chatbot that answers contextual sourcing questions based on the active dataset.
   - **AI Inquiry Letter generator** which creates formal supply inquiries in both English and Mandarin Chinese.

6. **Shortlist Exporter & Compare Grid**:
   - Direct side-by-side comparison matrix for up to 3 suppliers.
   - Add suppliers to a favorite shortlist and export to standard CSV or download a clean print-ready PDF template.

---

## 🛠️ Tech Stack & Architecture

- **Core**: Vanilla HTML5, CSS3, and modern JavaScript (ES6+).
- **Zero-Setup Execution**: Fully refactored to use sequential global script loading instead of ES module imports. This allows the application to load perfectly:
  1. **Directly via the File System** (`file://` protocol by double-clicking `index.html`).
  2. **Over a Local Server** (`http://localhost:3000`).
- **Dependencies**: FontAwesome Icons (loaded via CDN) and standard browser APIs (Canvas, SVGs).

---

## 📂 Project Structure

```text
├── index.html       # Application HTML markup & semantic structure
├── style.css        # Premium styles, animations, layouts, and responsive CSS
├── data.js          # Pre-populated supplier database (20+ detailed records)
├── i18n.js          # Localization dictionary (English, Indonesian, Chinese)
├── app.js           # Core JavaScript controller & animation systems
├── server.js        # Optional simple Node.js web server
└── README.md        # Documentation
```

---

## 🚀 How to Run

### Method 1: Double-Click (Zero Setup)
Simply navigate to the project folder and double-click `index.html` to run the app directly in any modern browser.

### Method 2: Local HTTP Server (Recommended)
1. Ensure you have Node.js installed.
2. Run the server file:
   ```bash
   node server.js
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your web browser.
