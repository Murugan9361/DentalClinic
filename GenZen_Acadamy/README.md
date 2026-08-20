# GenZen Academy — React Marketing Website

> **Empowering Future Tech Professionals** | Learn | Build | Innovate

A premium, fully mobile-responsive React website for GenZen Academy, an IT training institute offering Full Stack Development, Data Science, Data Analytics, and Software Testing courses.

---

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`

---

## 📁 Project Structure

```
src/
├── assets/               # Static assets
├── components/
│   ├── GenZenLogo.jsx    # Brand logo (full + compact)
│   ├── Navbar.jsx        # Responsive navbar + mobile drawer
│   ├── Footer.jsx        # Full footer
│   ├── EnquiryDialog.jsx # Reusable enquiry/enrollment form dialog
│   ├── CourseEnquiryPopup.jsx # Auto-popup (8s delay, once/session)
│   ├── ParticleCanvas.jsx    # Canvas particle animation (hero)
│   ├── ReviewsSection.jsx    # Filterable student reviews
│   └── ScrollToTop.jsx   # Scroll-to-top FAB
├── data/
│   ├── courses.js        # Course details, modules, skills
│   ├── reviews.js        # Student testimonials
│   └── placementSteps.js # 8-step placement process
├── pages/
│   ├── HomePage.jsx      # Hero + courses + why + reviews + FAQ
│   ├── CoursesPage.jsx   # All courses listing
│   ├── CourseDetailPage.jsx  # Stepper curriculum view
│   ├── AboutPage.jsx     # Mission, team, timeline
│   ├── PlacementsPage.jsx    # Process stepper + partners + FAQ
│   └── ContactPage.jsx   # Two-column contact form + info
├── services/
│   └── emailService.js   # EmailJS integration wrapper
├── theme/
│   └── theme.js          # MUI light + dark themes, brand colors
├── App.jsx               # Router + theme toggle + layout
└── main.jsx              # React entry point
```

---

## 📧 EmailJS Setup (Required for Forms)

All contact forms use [EmailJS](https://www.emailjs.com) — no backend needed.

### Steps:
1. Go to [emailjs.com](https://www.emailjs.com) → create a **free account**
2. Click **Add New Service** → connect Gmail/Outlook → note the **Service ID**
3. Click **Email Templates** → Create template with these variables:
   ```
   From: {{from_name}} ({{from_email}})
   Phone: {{phone}}
   Course: {{course}}
   Message: {{message}}
   ```
   Note the **Template ID**
4. Go to **Account → API Keys** → copy your **Public Key**
5. Create a `.env` file in the project root:
   ```env
   VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxxxxxx
   ```
6. Restart the dev server: `npm run dev`

---

## 🎨 Brand Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Deep Navy | `#0A1F5C` | Primary dark |
| Royal Blue | `#2563EB` | Primary brand |
| Sky Blue | `#3B9AE1` | Light accents |
| Vivid Orange | `#F97316` | CTA highlight |
| Golden Yellow | `#FBBF24` | Stats, highlights |
| Magenta/Pink | `#D6249F` | Gradient, QA |
| Purple | `#7C3AED` | Gradient, DS |

**GenZen Gradient:** Navy → Blue → Purple → Magenta → Orange → Yellow

---

## ✨ Features

- ✅ **6 Pages**: Home, Courses, Course Detail, About, Placements, Contact
- ✅ **Light + Dark Mode** (persisted in localStorage, defaults to system)
- ✅ **Framer Motion** page transitions + section animations
- ✅ **react-hook-form + yup** validation on all forms
- ✅ **EmailJS** integration — no backend required
- ✅ **Auto Enquiry Popup** — 8s delay, once per session
- ✅ **MUI Stepper** curriculum view on course detail pages
- ✅ **MUI Stepper** for the 8-step placement process
- ✅ **Filterable Reviews** — tabs by course
- ✅ **Canvas Particle Animation** in hero (logo dot motif)
- ✅ **Fully Responsive** — xs/sm/md/lg/xl breakpoints
- ✅ **Scroll-to-top FAB**

---

## 🛠 Tech Stack

- **React 19** + Vite
- **MUI v7** (Material UI)
- **React Router v7**
- **Framer Motion**
- **react-hook-form** + **yup**
- **@emailjs/browser**
