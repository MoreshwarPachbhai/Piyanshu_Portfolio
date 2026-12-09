# Piyanshu Dolare — Aeronautical Engineering Portfolio

A responsive, accessible **Neo-Brutalist** personal portfolio website built with plain HTML, CSS, and vanilla JavaScript—showcasing Aeronautical Engineering education, UAV & robotics projects, technical skills, and aero-modelling achievements.

---

## Project Structure Diagram

```text
Piyanshu_Portfolio/
├── index.html                          # Main portfolio page (Hero, About, Skills, Projects, Education, Contact, Footer)
├── style-guide.html                    # Neo-Brutalist design system & component preview
├── content.json                        # Structured resume & project data source
├── README.md                           # Project documentation & structure diagram
├── css/
│   └── style.css                       # Design tokens, neo-brutalist components, responsive grids & animations
├── js/
│   └── main.js                         # Mobile menu, smooth scroll, active nav, scroll reveal, copy email & form UI
└── assets/
    └── images/
        ├── Payload.jpg                 # Fixed-Wing UAV with Payload Delivery Mechanism
        ├── vitol.jpg                   # VTOL UAV Development Project
        ├── autonomous-drone.jpg        # Autonomous Drone System (CC BY-SA 2.0)
        ├── human-following-robot-1.jpg # Human Following Robot prototype (front/side view)
        └── human-following-robot-2.jpg # Human Following Robot prototype (top/rear testing view)
```

### Architecture & Page Flow

```mermaid
flowchart TD
    Root["Piyanshu_Portfolio/"] --> HTML["index.html (Semantic Portfolio)"]
    Root --> Guide["style-guide.html (Design System Preview)"]
    Root --> Data["content.json (Resume & Project Data)"]
    Root --> CSS["css/style.css (Neo-Brutalist Tokens & Layout)"]
    Root --> JS["js/main.js (Interactive Behaviors)"]
    Root --> Assets["assets/images/ (Project Media)"]

    HTML --> CSS
    HTML --> JS
    HTML --> Assets
    Guide --> CSS

    subgraph Sections["Portfolio Sections in index.html"]
        Nav["Sticky Navbar + Mobile Drawer"] --> Hero["Hero & Flight Brief"]
        Hero --> About["#about — Summary & Profile Facts"]
        About --> Skills["#skills — Tools, Technical & Soft Skills"]
        Skills --> Projects["#projects — 4 Hardware & UAV Builds"]
        Projects --> Edu["#education — Timeline, Leadership & Awards"]
        Edu --> Contact["#contact — Direct Channels & Mailto Form"]
    end
```

---

## Key Features

- **Neo-Brutalist Visual System:** `3px–4px` solid black borders, zero-blur hard offset shadows (`4px`/`6px`/`8px`), bold flat accent fills (yellow, cyan, lime, pink, orange) over a cream blueprint grid, rotated stickers, and press-down button mechanics.
- **Responsive Layout:** Adapts cleanly across mobile (`360px+`), tablet (`768px+`), and desktop (`1280px+`) using `minmax(0, 1fr)` grid tracks and fluid `clamp()` typography.
- **Accessible Interactions (`js/main.js`):**
  - Mobile hamburger drawer (`#nav-toggle` / `#primary-nav`) with `aria-expanded`, `Escape` key closing, and desktop resize reset.
  - Smooth-scroll navigation and `IntersectionObserver` active-link highlighting.
  - Scroll-reveal transitions with `.no-js` / `.js-ready` guard and `prefers-reduced-motion` fallback.
  - One-click email copy button and validated `mailto:` contact form.
- **Projects Included:**
  1. **Fixed-Wing UAV with Payload Delivery Mechanism** (`Payload.jpg`)
  2. **VTOL UAV Development Project** (`vitol.jpg`, Team Lead)
  3. **Autonomous Drone System** (`autonomous-drone.jpg`)
  4. **Human Following Robot – Independently Developed Prototype** (`human-following-robot-1.jpg` & `human-following-robot-2.jpg` split view)

---

## Image Credits & Licenses

- `Payload.jpg`, `vitol.jpg`, `human-following-robot-1.jpg`, `human-following-robot-2.jpg`: Provided by Piyanshu Dolare.
- `autonomous-drone.jpg`: *"Flying quadcopter drone agriculture farming"* by **ackab1** ([Flickr](https://www.flickr.com/photos/57826643@N08/15712761628)), licensed under [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/).

---

## Running Locally

### Option 1: Open Directly
Open `index.html` directly in any modern browser (Chrome, Edge, Firefox).

### Option 2: Local HTTP Server
```powershell
cd c:\Users\mores\Downloads\Piyanshu_Portfolio
python -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

---

## Deployment

- **Netlify Drop:** Drag and drop the `Piyanshu_Portfolio/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop).
- **GitHub Pages:** Push the folder contents to a GitHub repository and enable **Settings → Pages → Deploy from a branch (`main` / root)**.
