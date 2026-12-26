# Web Services — Freelance Web Developer Portfolio

A clean, responsive, dark-themed portfolio website built for **Web Services** using plain HTML5, CSS3, Vanilla JavaScript, Bootstrap 5.3, and Bootstrap Icons—no frameworks or build tools required.

## Tech Stack

- **HTML5** — Semantic landmarks, accessible forms, SEO & Open Graph metadata
- **CSS3** — Custom properties, hairline architectural borders, responsive grid, reduced-motion support
- **JavaScript (ES6+)** — Centralized config, typing effect, Intersection Observer scroll reveal & active nav, project modal, validated WhatsApp enquiry flow
- **Bootstrap 5.3** (CDN)
- **Bootstrap Icons** (CDN)
- **Google Fonts — Inter** (CDN) + system monospace font stack

## Folder Structure

```text
web-services/
│
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   ├── images/
│   │   ├── project-interior.jpg
│   │   ├── project-agriculture.jpg
│   │   ├── project-clinic.jpg
│   │   └── og-image.jpg
│   └── icons/
│       └── favicon.svg
└── README.md
```

## Run Locally

1. **Direct browser:** Double-click `index.html` to open it in any modern browser.
2. **VS Code Live Server:** Open this folder in VS Code, right-click `index.html`, and select **Open with Live Server**.

## Customize Your Contact Details

Open `assets/js/script.js` and edit the `SITE_CONFIG` object at the top of the file:

```js
const SITE_CONFIG = {
  brandName: "Web Services",
  email: "your-email@example.com",
  phoneDisplay: "+91 XXXXX XXXXX",
  whatsappNumber: "", // Digits only with country code, e.g. "919876543210"
  location: "Bengaluru, India",
  githubUrl: "https://github.com/your-username",
  linkedinUrl: "https://linkedin.com/in/your-profile",
  formEndpoint: "",
  typingRoles: [
    "Web Developer",
    "Website Designer",
    "Freelance Developer",
    "Business Website Developer"
  ]
};
```

- Setting `whatsappNumber` automatically updates all **Chat on WhatsApp** buttons and enables the pre-filled WhatsApp enquiry flow in the contact form.
- Leaving `githubUrl` or `linkedinUrl` empty hides those social links cleanly.

## Update Projects & Replace Images

1. Replace the image files inside `assets/images/` (recommended `16:10` ratio for project cards and `1200×630` for `og-image.jpg`).
2. Edit the `PROJECTS` array in `assets/js/script.js` to update titles, descriptions, features, tech tags, `status` (e.g., `"Live"` or `"Concept"`), or add a `liveUrl`. When `liveUrl` is set, a **Live Preview** button appears inside the project detail modal automatically.

## Connect a Real Form Backend (Optional)

To submit enquiries directly to a backend or service like Formspree instead of opening WhatsApp:

1. Create a form endpoint URL (e.g., `https://formspree.io/f/your-form-id`).
2. Paste it into `SITE_CONFIG.formEndpoint` in `assets/js/script.js`.
3. Update the submit button label in `index.html` from `Send Enquiry via WhatsApp` to `Send Enquiry`.

If the endpoint request fails, the form falls back to the WhatsApp/copy-message flow without faking success.

## Deploy to Vercel (Recommended)

This project is already configured for Vercel with `vercel.json` and `.vercelignore`.

### Option A — Deploy via Vercel CLI (Fastest)
```bash
cd D:\web-services
npx vercel
```
Follow the prompts to log in and link/create your project. For a production deploy:
```bash
npx vercel --prod
```

### Option B — Deploy via GitHub
1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new), import the repository, keep Framework Preset as **Other**, and click **Deploy**.
3. Every future push to `main` will redeploy automatically.

## Deploy to GitHub Pages

1. Create a new GitHub repository (e.g., `web-services`).
2. Push all files from this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial Web Services portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/web-services.git
   git push -u origin main
   ```
3. In GitHub, go to **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
5. Your site will be live at `https://<your-username>.github.io/web-services/`.
