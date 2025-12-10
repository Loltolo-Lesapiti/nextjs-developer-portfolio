# 🚀 Developer Portfolio Template

**Built with Next.js 16 · TailwindCSS 4 · shadcn/ui · React 19**

A modern, fast, and fully customizable developer portfolio — designed for job seekers, freelancers, and creators.  
This template is **100% dynamic**, with all content stored in the `/data` directory for easy editing and reuse, making it ideal both for **personal use** and for selling as a reusable template.

---

## ✨ Features

### 🎨 Modern UI & Design

- Built with **Next.js App Router**
- **TailwindCSS 4** styling
- **shadcn/ui** components (Radix-based)
- Fully responsive across all screens
- Smooth animations with **tw-animate-css**

### ⚡ Performance & SEO

- Built on Next.js Server Components
- SEO-friendly metadata
- Optimized for speed and accessibility
- Automatic image optimization

### 🧩 Fully Dynamic Content

All portfolio content lives in the `/data` folder:

/data/
├── hero.ts
├── about.ts
├── projects.ts
├── experience.ts
├── contact.ts
├── socials.ts
└── ...

Update a file → portfolio updates automatically.  
No component changes required.

### 🛠 Developer Friendly

- Clean file structure
- Reusable UI components
- Dark mode support
- Typed with **TypeScript 5**
- Icon system powered by **lucide-react**

---

## 🗂 Project Structure

portfolio/
├── app/
│ ├── layout.tsx
│ ├── page.tsx
│ └── components/
├── components/
│ └── ui/ # shadcn components
├── data/ # dynamic portfolio content
├── public/
├── styles/
├── package.json
├── tailwind.config.js
└── README.md

---

## 📦 Installation & Setup

Clone the project:

```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio

Install dependencies:

npm install

Run the development server:

npm run dev


Open the app at:
http://localhost:3000

🛠 Customization Guide
1. Update Your Content

Modify the /data folder files:

hero.ts → Title, intro

about.ts → Bio, skills

projects.ts → Your projects

experience.ts → Work history

contact.ts → Email, CTA

socials.ts → GitHub, LinkedIn, etc.

Example (projects.ts):

export const projects = [
  {
    title: "Analytics Dashboard",
    description: "A modern dashboard built with real-time analytics.",
    tech: ["Next.js", "TypeScript", "TailwindCSS"],
    image: "/projects/dashboard.png",
    github: "",
    demo: "",
  },
];


2. Change Colors & Branding

Update theme settings in:

tailwind.config.js


Dark mode theming lives in:

app/providers.tsx

3. Replace Images

Drop assets into:

/public


And update paths in /data.

🚢 Deployment
✔ Deploy on Vercel (Recommended)

Commit & push your project

Visit https://vercel.com/new

Import your GitHub repo

Click Deploy

Other supported options:

Netlify

Render

Custom Node server (npm start)

🧪 Scripts
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "eslint"
}

📈 SEO & Metadata

Edit SEO config inside:

app/layout.tsx


You can customize:

Page title

Descriptions

Open Graph

Favicons

Social previews

🛒 Licensing (For Template Sales)

This section protects your rights when selling:

✔ Allowed

Buyers may:

Use the portfolio for personal or business use

Modify all content, design, and code

Deploy unlimited personal sites

❌ Not Allowed

Buyers cannot:

Resell or redistribute the template

Use it to produce competing templates

Claim the original code/design as their own

Add platform-specific terms if using Gumroad, LemonSqueezy, etc.

🤝 Contributing

If open-source → PRs welcome.
If paid template → remove or modify this section.

📬 Support / Contact

If you need help or customization:

Email: petrolesapiti@gmail.com

Website: https://petro-lesapiti.vercel.app/

GitHub: https://github.com/Loltolo-Lesapiti
```
