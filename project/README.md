# Serenity Wellness Studio — Website Project

## 1. Project Overview

**Business Chosen:** Serenity Wellness Studio — a fitness & wellness center (gym, yoga, nutrition, physiotherapy) located in Indiranagar, Bengaluru.

### Business Problem
Like many local fitness studios, Serenity Wellness Studio relied on word-of-mouth and Instagram alone. They had no website, making it hard for potential clients to discover services, pricing, or book trial sessions. Walk-in inquiries consumed staff time, and the business had no online presence that reflected its professional quality.

### Target Audience
- Working professionals (25–45) in Indiranagar/Bengaluru looking for convenient fitness options
- Health-conscious individuals seeking personal training, yoga, or nutrition guidance
- People recovering from injury seeking physiotherapy
- New residents searching online for "gym near me"

### Website Goals
- Establish a credible online presence
- Clearly communicate services, pricing, and location
- Allow visitors to book trial classes/appointments online without calling
- Showcase testimonials and facility photos to build trust
- Be fully mobile-responsive since most searches happen on phones

### Expected Business Benefits
- Increased trial bookings via the online form (reducing front-desk load)
- Better local SEO presence ("gym Indiranagar", "yoga Bengaluru")
- Improved brand perception through professional design
- Higher conversion from social media followers to paying members
- Foundation for future features: online payments, WhatsApp bot, loyalty programs

---

## 2. Folder Structure

```
serenity-wellness-studio/
│
├── index.html              # Home page
├── about.html               # About Us page
├── services.html            # Services & Pricing page
├── gallery.html              # Photo gallery with lightbox
├── testimonials.html         # Member testimonials
├── contact.html              # Contact page with form + map
├── booking.html              # Appointment/booking form
│
├── css/
│   └── style.css            # All styling (mobile-first, responsive)
│
├── js/
│   └── script.js            # Navigation, animations, form validation
│
├── images/                   # (optional local images folder — currently
│                              #  using hosted Unsplash/randomuser images)
│
└── docs/
    ├── project-report.md     # Full project report
    └── pitch-script.md        # 3-minute live pitch script
```

---

## 3. How to Run Locally (VS Code)

1. Unzip the project folder.
2. Open the folder in VS Code (`File > Open Folder`).
3. Install the **Live Server** extension (by Ritwick Dey) if you don't have it.
4. Right-click `index.html` → **"Open with Live Server"**.
5. The site opens at `http://127.0.0.1:5500/index.html` and auto-reloads on changes.

Alternatively, just double-click `index.html` to open it directly in a browser (all features work without a server, except the form will need a server for full AJAX integration later).

---

## 4. SEO & Accessibility Notes

- Every page has a unique `<title>` and `<meta name="description">`.
- Semantic HTML5 tags used: `<header>`, `<nav>`, `<main-equivalent sections>`, `<footer>`, `<section>`.
- All images include descriptive `alt` attributes.
- Form inputs have associated `<label>` elements.
- Color contrast follows WCAG AA guidelines (dark text on light backgrounds, white text on dark green).
- Buttons and links have visible focus/hover states.
- `aria-label` attributes used on icon-only buttons (hamburger menu, lightbox close, back-to-top).

---

## 5. GitHub Setup & Deployment

### Upload to GitHub
```bash
cd serenity-wellness-studio
git init
git add .
git commit -m "Initial commit: Serenity Wellness Studio website"
git branch -M main
git remote add origin https://github.com/<your-username>/serenity-wellness-studio.git
git push -u origin main
```

### Repository Structure
Keep the same folder structure as above. Add a `.gitignore` if you later introduce `node_modules` or build tools (not needed for this static site).

### Deploy on GitHub Pages
1. Go to your repo → **Settings → Pages**.
2. Under "Source", select branch `main` and folder `/ (root)`.
3. Save. Your site will be live at:
   `https://<your-username>.github.io/serenity-wellness-studio/`

### Deploy on Netlify
1. Sign in at netlify.com → **Add new site → Deploy manually**.
2. Drag and drop the project folder (or connect your GitHub repo for auto-deploys).
3. Netlify generates a live URL instantly (e.g., `serenity-wellness.netlify.app`).

### Deploy on Vercel
1. Sign in at vercel.com → **Add New Project**.
2. Import your GitHub repository.
3. Framework preset: "Other" (static site) — no build command needed.
4. Click Deploy. Vercel provides a live URL (e.g., `serenity-wellness.vercel.app`).

---

## 6. Bonus Feature Suggestions (Future Roadmap)

- **Online Booking Integration**: Connect the booking form to Calendly or a backend (Node.js/Express + database) to store real appointments and send confirmation emails.
- **WhatsApp Integration**: Add a floating WhatsApp chat widget using the `wa.me` API for instant inquiries.
- **Online Payments**: Integrate Razorpay or Stripe for membership fee payments and renewals.
- **Customer Reviews System**: Allow members to submit reviews via a form that stores data in Firebase/Supabase and displays them dynamically.
- **AI Chatbot**: Embed a simple chatbot (e.g., using Dialogflow or a lightweight JS widget) to answer FAQs about pricing, timings, and services 24/7.
