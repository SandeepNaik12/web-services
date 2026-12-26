# Web Services — Portfolio Website Build Specification

> **Purpose:** Complete master specification for building the **Web Services** freelance web developer portfolio website.  
> **Key Principle:** The final site must look like it was **hand-crafted by a real, experienced web developer**—not generated from an AI template or generic SaaS landing page.

---

## 1. Project Identity & Objective

- **Brand Name:** `Web Services`
- **Role / Positioning:** Freelance web developer building modern, responsive, practical websites for small businesses and local companies.
- **Primary Goals:**
  - Present a credible, grounded, trustworthy developer brand.
  - Clearly explain services, technical stack, and working process.
  - Showcase selected website concepts with honest labeling.
  - Generate enquiries through **WhatsApp** and a validated **contact form**.
  - Convert local business owners into paying clients.
- **Placeholder Contact Policy:** Email, phone/WhatsApp number, GitHub, and LinkedIn will be updated later. Keep all personal/contact values centralized in a single config object in `assets/js/script.js`.

---

## 2. Technology Stack & Constraints

Use **only**:
- HTML5 (semantic)
- CSS3 (custom properties, modern layout)
- Vanilla JavaScript (ES6+)
- Bootstrap 5.3 (via CDN)
- Bootstrap Icons (via CDN)
- Google Fonts — **Inter** (via CDN), plus system monospace stack for developer metadata (`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`)

### Strict Restrictions
- No React, Next.js, Angular, Vue, or any frontend framework.
- No Node.js, npm, Vite, Webpack, or build tools.
- No heavy animation libraries (GSAP, AOS, Lottie, etc.).
- Must run directly by opening `index.html` or via VS Code Live Server.
- Clean, separated, well-commented, easy-to-maintain code.

---

## 3. Anti-AI Design Direction (How to Make It Look Like a Real Developer Built It)

### Avoid These "AI-Generated" Clichés
- Do **not** use purple/blue/cyan neon glows, floating rainbow blobs, or loud glassmorphism everywhere.
- Do **not** repeat the exact same centered heading + 3 identical glowing cards layout for every section.
- Do **not** add cheesy code snippets like `const passion = "coding";` or `console.log("Hello World")`.
- Do **not** use fake proficiency progress bars, invented client counts, fake star ratings, or stock cartoon avatars.
- Do **not** use filler AI copywriting buzzwords: *"elevate your digital presence"*, *"unleash the power"*, *"cutting-edge"*, *"seamless"*, *"robust"*, *"bespoke"*, *"pixel-perfect"*, *"crafted with passion"*, *"your vision, our reality"*.
- Do **not** bounce, spin, or float every icon and card around the screen.

### Do This Instead (Authentic Developer Craft)
- **Architectural discipline:** Crisp `1px` hairline borders (`#1E293B`), subtle stepped dark surfaces, generous negative space, and tight alignment to a clean grid.
- **Restrained color usage:** Green (`#16A34A` / `#22C55E`) is a **signal color**, not wallpaper—use it for primary CTAs, the availability indicator dot, active nav state, tiny section indices, and subtle focus/hover highlights.
- **Developer typography:** Pair bold, tightly tracked **Inter** headings (`letter-spacing: -0.025em` to `-0.03em`) with small uppercase monospace metadata labels (`01 / ABOUT`, `CONCEPT`, `HTML5`, `RESPONSIVE`, step numbers `01`–`04`). Use `tabular-nums` for numbers.
- **Varied section rhythms:** Alternate between split layouts, hairline horizontal strips, 2×2 architectural grids, structured skill index rows, editorial browser-framed project cards, and a horizontal-to-vertical process timeline.
- **Human, plainspoken copy:** Write the way a real freelancer speaks to a shop owner, clinic, or interior designer—clear, direct, no hype.
- **Engineered micro-interactions:** Fast, crisp transitions (`180ms–240ms cubic-bezier(0.22, 1, 0.36, 1)`), subtle border brightening on hover, understated `2px–4px` lift—never sluggish or flashy.

---

## 4. Visual System & Color Tokens

Define all tokens in `:root` inside `assets/css/style.css`:

```css
:root {
  --bg-primary: #0B1120;
  --bg-secondary: #111827;
  --bg-card: #151F30;
  --bg-card-hover: #19253A;

  --accent-primary: #16A34A;
  --accent-secondary: #22C55E;
  --accent-soft: rgba(34, 197, 94, 0.12);
  --accent-border: rgba(34, 197, 94, 0.35);

  --text-primary: #F8FAFC;
  --text-secondary: #94A3B8;
  --text-muted: #64748B;

  --border-subtle: #1E293B;
  --border-strong: #334155;

  --font-sans: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;

  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;

  --transition-fast: 180ms cubic-bezier(0.22, 1, 0.36, 1);
  --transition-base: 260ms cubic-bezier(0.22, 1, 0.36, 1);
}
```

### Typography Scale (Fluid via `clamp()`)
- **Hero H1:** `clamp(2.25rem, 4.6vw, 3.75rem)`, weight `700`, line-height `1.08`, letter-spacing `-0.03em`.
- **Section H2:** `clamp(1.75rem, 3vw, 2.35rem)`, weight `700`, line-height `1.18`, letter-spacing `-0.025em`.
- **Body copy:** `0.975rem–1.05rem`, line-height `1.7`, color `--text-secondary`, max measure `~62ch`.
- **Eyebrow / mono metadata:** `0.75rem`, monospace, uppercase, letter-spacing `0.08em`.

### Background Texture
- Use an extremely subtle CSS dot or fine grid overlay (`opacity` around `0.03–0.05`) in the hero section only, masked softly toward the edges so it fades naturally into `#0B1120`.
- Keep one restrained radial green ambient light (`rgba(22, 163, 74, 0.12)`) behind the hero preview—nothing louder.

---

## 5. Folder Structure

```text
web-services/
│
├── index.html
│
├── assets/
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   └── script.js
│   │
│   ├── images/
│   │   ├── project-interior.jpg
│   │   ├── project-agriculture.jpg
│   │   ├── project-clinic.jpg
│   │   └── og-image.jpg
│   │
│   └── icons/
│       └── favicon.svg
│
└── README.md
```

> **Note:** Since no personal photo is required for the **Web Services** brand, `profile.jpg` is optional—keep the About section focused on a clean developer info/spec panel. Add `profile.jpg` later only if you want a personal photo.

---

## 6. Section-by-Section Architecture

Build a single-page site with **11 distinct sections**. Every section must have a unique `id` matching the navigation links.

### 1. Sticky Navigation Bar (`<header>`)
- **Left:** Clean text/code-inspired brand mark: `<Web Services />` or a crisp square monogram + **`Web Services`** (clickable, scrolls to `#home`).
- **Center/Right Links:** `Home`, `About`, `Services`, `Skills`, `Projects`, `Contact`
- **Primary Action Button:** `Let's Talk` (scrolls to `#contact`).
- **Behavior:**
  - Sticky top (`position: sticky` or `fixed-top`).
  - Subtle dark translucent surface with `backdrop-filter: blur(12px)` and bottom hairline border once scrolled.
  - Active section highlighting via Intersection Observer with clean underline/color indicator.
  - Smooth Bootstrap mobile drawer/collapse menu with crisp toggle animation and auto-close on link click.

### 2. Hero Section (`#home`)
Two-column asymmetric layout (`col-lg-7` / `col-lg-5` or `6/6` with balanced spacing).

**Left Column:**
- Small availability status pill (not loud): green pulsing-free or very subtle status dot + `AVAILABLE FOR FREELANCE PROJECTS`
- **Main Headline (`<h1>`):**  
  `I Build Modern Websites That Help Businesses Grow.`  
  *(Highlight only 1–2 key words, e.g. `Modern Websites` or `Businesses Grow.`, in `#22C55E` — don't color half the heading.)*
- **Role Line (subtle typing animation):**  
  Static prefix (`Role:` or subtle terminal prompt `>`) + rotating text:
  - `Web Developer`
  - `Website Designer`
  - `Freelance Developer`
  - `Business Website Developer`
  - Fixed min-height / width safeguard so **zero layout shift** occurs.
  - Respect `prefers-reduced-motion` (show static `Web Developer` when reduced motion is enabled).
- **Description:**  
  `I build responsive, fast, and practical websites for small businesses and local companies—focused on clear design, smooth navigation, and turning visitors into enquiries.`
- **CTA Buttons:**
  - Primary: `View My Work` → `#projects`
  - Secondary (outlined): `Let's Discuss Your Project` → `#contact`
- **Compact Stack Line:**  
  `HTML5` · `CSS3` · `JavaScript` · `Bootstrap` · `PHP` · `MySQL` (styled quietly in monospace muted text).

**Right Column — Authentic Developer Workspace Visual (HTML + CSS only, no stock images):**
Build a crisp, realistic **code editor / browser window mockup** that looks like a real tool a developer uses:
- Dark window frame with thin `#1E293B` border, macOS/editor-style header bar showing a real filename tab (e.g., `index.html` and `styles.css` tabs).
- **Authentic, practical code snippet** — real semantic structure for a business site (e.g., header, responsive layout grid, WhatsApp enquiry button markup), properly syntax-highlighted using the muted palette + green accent.
- Subtle overlapping compact **preview status bar** or mini UI chip showing realistic build checks (e.g., `Responsive: Desktop / Mobile`, `WhatsApp Ready`, `Clean Semantic HTML`) — no fake Lighthouse 100/100 score badges!
- Subtle `1`–`2` small floating tech tags or clean corner badges; keep motion extremely gentle or hover-responsive so it feels grounded and intentional.

### 3. Capabilities Strip / Highlights (`#highlights`)
- Compact horizontal band directly below the hero separated by top/bottom hairline borders (`#1E293B`) on `--bg-secondary`.
- **4 items** (minimal icon + title + short 3–5 word sublabel, **not** tall bulky cards):
  1. **Responsive Development** — Works on every screen
  2. **Modern UI Design** — Clean, readable layouts
  3. **Business-Focused** — Built around enquiries
  4. **Clean, Maintainable Code** — Easy to update later
- **No** fake client numbers, years of experience, or awards.

### 4. About Section (`#about`)
Asymmetric two-column layout.

**Left Column (`col-lg-7`):**
- Monospace eyebrow: `01 / ABOUT`
- Heading: `A Little About Me`
- Copy (direct, honest, human):
  - `I'm a freelance web developer behind Web Services, focused on building websites that combine clean design, reliable functionality, and real business utility.`
  - `I work across frontend and backend web technologies to create sites that load quickly, read clearly on mobile devices, and guide visitors toward taking action.`
  - `My approach is straightforward: understand what your business actually offers, structure the content clearly, and build a professional online presence without unnecessary complexity.`

**Right Column (`col-lg-5`):**
- Clean, structured **Developer Profile Card** formatted like a minimal technical spec sheet (key-value rows separated by hairline dividers):
  - `Brand` — `Web Services`
  - `Focus` — `Business Websites`
  - `Frontend` — `HTML, CSS, JS, Bootstrap`
  - `Backend` — `PHP, MySQL, Java, Spring Boot`
  - `Maintenance` — `Updates & Bug Fixes`
  - `Location` — `Bengaluru, India` *(populated from config)*
- Subtle status line at the bottom of the card with a green dot: `Currently taking new website projects`.
- **No** invented degrees, job titles, employers, or testimonials.

### 5. Services Section (`#services`)
- Monospace eyebrow: `02 / SERVICES`
- Heading: `What I Can Do For Your Business`
- Layout: **Clean 2×2 architectural grid** (`col-md-6`) with crisp card borders, subtle number tags (`01`–`04`), Bootstrap Icon inside a compact bordered icon box, short description, and concise bullet checklist.

1. **01 — Business Website Development**
   - *Professional websites for local businesses to showcase their services, build trust, and receive customer enquiries.*
   - Responsive design
   - Multi-page or single-page structure
   - Clear contact information
   - WhatsApp enquiry integration
   - Google Maps location integration

2. **02 — Responsive Website Design**
   - *Layouts engineered to stay sharp, readable, and easy to navigate on desktops, tablets, and mobile phones.*
   - Mobile-first layouts
   - Clean UI components
   - Consistent typography
   - Intuitive navigation

3. **03 — Website Redesign**
   - *Refresh outdated, cluttered websites into modern, trustworthy experiences that work smoothly on mobile.*
   - Updated visual hierarchy
   - Cleaner section layouts
   - Improved mobile usability
   - Better content organization

4. **04 — Website Maintenance**
   - *Practical ongoing updates to keep your business website accurate, functional, and up to date.*
   - Text and content updates
   - Image replacements
   - Basic bug fixes
   - Incremental improvements

- Hover effect: subtle border highlight toward `#334155` / `--accent-border`, slight surface shift (`--bg-card-hover`), understated `translateY(-3px)`.

### 6. Skills & Technologies (`#skills`)
- Monospace eyebrow: `03 / TECH STACK`
- Heading: `Technologies I Work With`
- Layout: **3 clean structured category rows or columns** (avoid puffy rainbow pills and **never** use fake percentage bars):
  - **Frontend:** `HTML5`, `CSS3`, `JavaScript`, `Bootstrap 5`
  - **Backend:** `PHP`, `MySQL`, `Java`, `Spring Boot`
  - **Tools & Workflow:** `Git`, `GitHub`, `VS Code`, `AI-Assisted Dev Tools`
- Each skill item sits in a clean hairline-bordered compact tile with a crisp monochrome/accent icon and clear label.
- Include a short 1-line note explaining the practical benefit (e.g., *"Chosen for speed, reliability, and easy long-term maintenance."*).

### 7. Featured Projects (`#projects`)
- Monospace eyebrow: `04 / SELECTED WORK`
- Heading: `Selected Projects`
- Description: `A collection of website concepts demonstrating how I structure layouts, services, and enquiry flows for local businesses.`
- Layout: **3 clean browser-framed project cards** (with option for the first project to span wider on desktop for editorial hierarchy, or a sharp balanced 3-column grid where cards stay clean and airy).
- Each card includes:
  - Minimal browser chrome bar (3 subtle dots + filename/category label + clear **`CONCEPT`** badge).
  - Large `16:10` preview image from `assets/images/` with `loading="lazy"`, proper `width`/`height`, and clean CSS fallback gradient/pattern if placeholder image isn't replaced yet.
  - Project title & short description.
  - Feature highlights (2–3 compact points or clean tags).
  - Technology tags in small monospace style.
  - **`View Project Details`** button opening a sleek **Bootstrap Modal** with full project overview, key features, tech stack, concept disclaimer, and a direct `"Request a Similar Website"` CTA (pre-fills the contact form requirement dropdown and scrolls to `#contact`).
  - Easy-to-edit **project data array** inside `assets/js/script.js` so live URLs and images can be swapped in one place later.
  - **Never** use fake live demo URLs or `href="#"`.

**Initial 3 Concept Projects:**
1. **Interior Design Website** (`assets/images/project-interior.jpg`)
   - Concept for an interior design studio showcasing services, completed interiors gallery, clean visual layouts, and customer enquiry section.
   - Tags: `HTML5`, `CSS3`, `Bootstrap 5`, `JavaScript`
2. **Agriculture Machinery Website** (`assets/images/project-agriculture.jpg`)
   - Concept for an agricultural machinery store featuring equipment showcase, product specs, repair & spare parts info, and enquiry options.
   - Tags: `HTML5`, `CSS3`, `Bootstrap 5`, `JavaScript`
3. **Clinic Website** (`assets/images/project-clinic.jpg`)
   - Concept for a healthcare clinic presenting medical services, doctor profiles, clinic facilities/timings, and appointment enquiry flow.
   - Tags: `HTML5`, `CSS3`, `Bootstrap 5`, `JavaScript`

### 8. Work Process (`#process`)
- Monospace eyebrow: `05 / PROCESS`
- Heading: `How I Work`
- **4-step timeline** — horizontal 4-column connected line on desktop, crisp vertical left-bordered timeline on mobile:
  - **01 — Understand:** Learn about your business, services, target customers, and goals.
  - **02 — Plan & Design:** Map out the page structure and craft a clean, readable layout.
  - **03 — Develop:** Build the responsive site with clean code and enquiry features.
  - **04 — Launch & Support:** Test across devices, go live, and handle agreed updates.

### 9. Call To Action Band (`#cta`)
- Full-width contained panel with crisp hairline border, dark elevated surface (`--bg-card`), and one very subtle top-corner radial green glow.
- Heading: `Have a Website Idea? Let's Build It Together.`
- Description: `Whether you need a new business website, a redesign, or ongoing updates, let's talk through what works best for you.`
- Buttons:
  - Primary: `Start a Project` → `#contact`
  - Secondary: `Chat on WhatsApp` → dynamic `https://wa.me/...` link from config

### 10. Contact Section (`#contact`)
- Monospace eyebrow: `06 / CONTACT`
- Heading: `Let's Talk About Your Project`
- Description: `Have a website requirement for your business? Send the details below or message directly on WhatsApp.`
- **Two-column layout:**
  - **Left Column — Direct Contact Info Card:**
    - Brand: `Web Services`
    - WhatsApp (clickable link generated from config + placeholder note when unset)
    - Email (clickable `mailto:` link generated from config + optional copy-to-clipboard button with crisp inline feedback)
    - Location: `Bengaluru, India` *(editable in config)*
    - GitHub & LinkedIn links *(editable in config; styled cleanly, hidden or marked clearly if placeholder)*
    - Honest availability note: *"Typically responds within 24 hours."*
  - **Right Column — Validated Project Enquiry Form:**
    - `Name` *(required)*
    - `Email` *(required, format validated)*
    - `Phone Number` *(optional or validated if entered)*
    - `Business Name` *(optional)*
    - `Project Requirement` dropdown (`Business Website Development`, `Responsive Website Design`, `Website Redesign`, `Website Maintenance`, `Other`)
    - `Message` *(required, min length check)*
    - Submit button: `Send Enquiry via WhatsApp` (clearly labeled so visitors never think it secretly emailed a server!)
- **Honest Form Behavior (No Fake Submission):**
  - Validate required fields and email format client-side with accessible inline error messages (`aria-invalid`, clear visual styling).
  - Never show a fake *"Email sent successfully!"* toast when no backend is connected.
  - On valid submit:
    - Build a cleanly formatted, URL-encoded enquiry message containing Name, Email, Phone, Business Name, Requirement, and Message.
    - Open `https://wa.me/<number>?text=<encoded>` in a new tab (if WhatsApp number is configured).
    - If the placeholder number hasn't been replaced yet, show a clear, honest inline notice explaining that contact details are still being configured, and display the formatted message with a **Copy Message** button so testing still works transparently!
    - Include a clear `formEndpoint` field in the config object so a real backend/Formspree endpoint can be wired in later without rewriting the form logic.

### 11. Footer (`<footer>`)
- Clean, grounded layout with top hairline border (`#1E293B`):
  - **Web Services** brand mark + short 1-line description.
  - Quick navigation links (`Home`, `About`, `Services`, `Skills`, `Projects`, `Contact`).
  - Social icons (GitHub, LinkedIn, WhatsApp, Email — driven from config).
  - Bottom line: `© <dynamic year> Web Services. All rights reserved.` + `Designed & Developed with care.`

---

## 7. Centralized Configuration (`assets/js/script.js`)

Place a single, clearly documented `SITE_CONFIG` object at the very top of `assets/js/script.js`:

```js
/**
 * Web Services — Central Site Configuration
 * Update your personal contact details, social links, and project URLs here.
 * Leave placeholder values untouched until ready to go live.
 */
const SITE_CONFIG = {
  brandName: "Web Services",
  email: "your-email@example.com",       // TODO: Replace with your real email
  phoneDisplay: "+91 XXXXX XXXXX",       // TODO: Replace with your display phone number
  whatsappNumber: "",                    // TODO: Digits only with country code, e.g. "919876543210"
  location: "Bengaluru, India",
  githubUrl: "https://github.com/your-username",       // TODO: Replace or leave empty
  linkedinUrl: "https://linkedin.com/in/your-profile", // TODO: Replace or leave empty
  formEndpoint: "",                      // Optional: Add Formspree / backend URL later
  typingRoles: [
    "Web Developer",
    "Website Designer",
    "Freelance Developer",
    "Business Website Developer"
  ]
};
```

Also place a `PROJECTS` array right below `SITE_CONFIG` so project images, titles, descriptions, features, tech tags, `status: "Concept"`, and optional `liveUrl` / `repoUrl` can be updated in one place without touching HTML markup.

---

## 8. Animation & Interaction Spec

- **Entrance (Hero):** Subtle staggered fade + `12px` upward settle on load (`transform` + `opacity` only).
- **Typing effect:** Smooth typing/deleting loop with thin blinking cursor; fixed container height so zero layout shift; disabled cleanly under `prefers-reduced-motion`.
- **Scroll reveals:** Lightweight `IntersectionObserver` (`threshold: 0.12`, `unobserve` after reveal so elements animate **once**, never flickering on scroll-up).
- **Hover states:** Crisp border highlight, subtle surface shift, `2px–3px` card elevation, gentle image zoom (`scale(1.03)`) inside `overflow: hidden` frames.
- **Smooth navigation:** Active section highlight, smooth anchor scrolling, scroll-offset (`scroll-margin-top`) so sticky navbar never covers section headings.
- **Performance & Motion Safety:**
  - Only animate `transform`, `opacity`, and subtle `border-color`/`background-color`.
  - Complete `@media (prefers-reduced-motion: reduce)` rule disabling animations and transitions gracefully.

---

## 9. Responsive Design Targets

Verify clean layouts with **zero horizontal overflow** at:
- `1440px` (large desktop)
- `1024px` (laptop / landscape tablet)
- `768px` (tablet)
- `425px` (large mobile)
- `375px` (standard mobile)
- `320px` (small mobile)

Mobile priorities:
- Touch-friendly button sizes (`min-height: 44px`).
- Clean stacked hero with developer visual tucked cleanly beneath CTAs.
- Readable typography without awkward wrapping.
- Vertical timeline layout for Work Process.
- Easy full-width form inputs and mobile menu drawer.

---

## 10. SEO, Accessibility & Performance

### SEO
- `<title>Web Services | Freelance Web Developer</title>`
- Meaningful meta description (no keyword stuffing).
- Viewport, `<meta name="theme-color" content="#0B1120">`.
- Open Graph tags (`og:title`, `og:description`, `og:type`, `og:image` pointing to `assets/images/og-image.jpg`).
- SVG favicon (`assets/icons/favicon.svg`) matching the `WS` brand mark.
- Proper single `<h1>`, sequential `<h2>`/`<h3>` hierarchy, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`).

### Accessibility
- Skip-to-content link for keyboard users.
- Explicit `<label for="...">` for every input.
- Clear `:focus-visible` green outline rings.
- Descriptive `alt` text on all project images.
- `aria-label` on icon-only links/buttons, `aria-expanded` on mobile toggle, proper modal focus management via Bootstrap.
- Strong color contrast (`#F8FAFC` and `#94A3B8` on `#0B1120` / `#151F30`).

### Performance
- Lazy-load below-the-fold images (`loading="lazy"`, `decoding="async"`).
- Explicit aspect ratios / dimensions to avoid CLS.
- Minimal, modular Vanilla JS with zero console errors.
- No heavy external media or video backgrounds.

---

## 11. README.md Requirements

Create a clear, practical `README.md` covering:
1. Project overview (**Web Services**).
2. Tech stack.
3. Folder structure.
4. How to run locally (open `index.html` or VS Code Live Server).
5. How to edit `SITE_CONFIG` (email, phone, WhatsApp, location, social links).
6. How to replace placeholder project images & update `PROJECTS` data (adding real live links later).
7. How to connect a backend/Formspree endpoint later (`formEndpoint`).
8. Step-by-step GitHub Pages deployment guide.

---

## 12. Final Build Verification Checklist

Before declaring the build complete, verify every item:

### Authenticity & Design
- [ ] Looks like a handcrafted developer website, **not** a generic AI template.
- [ ] Consistent dark palette (`#0B1120`, `#111827`, `#151F30`) with restrained green accents.
- [ ] Inter + monospace typography paired cleanly with tight heading tracking.
- [ ] Varied section rhythms (split hero, hairline strip, spec card, 2×2 grid, skill index, browser-framed concepts, timeline).
- [ ] Zero cheesy buzzwords, fake stats, fake progress bars, or invented testimonials.
- [ ] Brand name is **`Web Services`** consistently across title, navbar, cards, config, and footer.

### Functionality
- [ ] All navbar and CTA links scroll smoothly to the right section IDs with scroll offset.
- [ ] Mobile hamburger menu opens, closes, and auto-dismisses on link click.
- [ ] Active nav section highlights cleanly during scroll.
- [ ] Typing animation works without layout shift and respects reduced motion.
- [ ] Project cards open the detail modal cleanly; "Request a Similar Website" pre-selects the form dropdown.
- [ ] Contact form validates required fields + email format and never fakes a backend submission.
- [ ] WhatsApp prefill fallback and placeholder-config notice both work cleanly.
- [ ] Copy-email button provides crisp feedback.
- [ ] Copyright year updates dynamically.

### Technical & Responsive
- [ ] Tested at `1440px`, `1024px`, `768px`, `425px`, `375px`, and `320px` with zero horizontal scroll.
- [ ] No broken image references, no `href="#"` stubs, no console errors.
- [ ] SEO metadata, SVG favicon, accessibility labels, and `prefers-reduced-motion` implemented.
- [ ] `README.md` complete and accurate.
