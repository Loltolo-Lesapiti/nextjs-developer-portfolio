# 🚀 Developer Portfolio Template

**Built with Next.js 16 · TailwindCSS 4 · shadcn/ui · React 19**

A modern, blazing-fast, and fully customizable developer portfolio designed for job seekers, freelancers, and creators. This template is **100% dynamic**, with all content managed through structured data files in the `/data` directory, making it effortless to customize and maintain.

---

## ✨ Features

### 🎨 Modern UI & Design

- **Next.js 16 App Router** - Latest React framework with server components
- **TailwindCSS 4** - Utility-first styling with modern CSS features
- **shadcn/ui Components** - Beautiful, accessible Radix UI primitives
- **Fully Responsive** - Perfect experience across all device sizes
- **Smooth Animations** - Polished interactions with tw-animate-css
- **Dark Mode Support** - Seamless theme switching

### ⚡ Performance & SEO

- **Server Components** - Optimized rendering for lightning-fast page loads
- **SEO Optimized** - Complete metadata and Open Graph support
- **Image Optimization** - Automatic Next.js image processing
- **Accessibility First** - WCAG compliant components
- **Core Web Vitals** - Excellent performance scores out of the box

### 🧩 Fully Dynamic Content System

All portfolio content is managed through TypeScript files in the `/data` directory:

```
/data/
├── hero.ts          # Hero section content
├── about.ts         # About me & skills
├── projects.ts      # Project showcase
├── experience.ts    # Work history
├── contact.ts       # Contact information
├── socials.ts       # Social media links
└── ...
```

**Update a file → Portfolio updates automatically.**  
No component modifications required!

### 🛠 Developer Experience

- **Clean Architecture** - Well-organized file structure
- **TypeScript 5** - Full type safety
- **Reusable Components** - DRY principles throughout
- **Icon System** - Comprehensive lucide-react icons
- **ESLint Configured** - Consistent code quality

---

## 🗂 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx           # Root layout & metadata
│   ├── page.tsx             # Homepage
│   ├── components/          # Page-specific components
│   └── providers.tsx        # Theme & context providers
├── components/
│   └── ui/                  # shadcn/ui components
├── data/                    # ⭐ Dynamic content files
├── public/                  # Static assets
├── styles/                  # Global styles
├── lib/                     # Utility functions
├── types/                   # TypeScript definitions
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

---

## 📦 Installation & Setup

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Quick Start

1. **Clone the repository:**

```bash
git clone https://github.com/Loltolo-Lesapiti/portfolio.git
cd portfolio
```

2. **Install dependencies:**

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Run the development server:**

```bash
npm run dev
```

4. **Open your browser:**

Navigate to [http://localhost:3000](http://localhost:3000)

---

## 🎨 Customization Guide

### 1. Update Your Content

All content is managed in the `/data` folder. Simply edit the TypeScript files:

| File            | Purpose                                 |
| --------------- | --------------------------------------- |
| `hero.ts`       | Main heading, tagline, and intro text   |
| `about.ts`      | Biography, skills, and expertise        |
| `projects.ts`   | Project portfolio with images and links |
| `experience.ts` | Work history and timeline               |
| `contact.ts`    | Contact form and email information      |
| `socials.ts`    | Social media profiles and links         |

**Example:** Editing `projects.ts`

```typescript
export const projects = [
  {
    title: "Analytics Dashboard",
    description:
      "A real-time analytics platform with interactive visualizations and data insights.",
    tech: ["Next.js", "TypeScript", "TailwindCSS", "Recharts"],
    image: "/projects/dashboard.png",
    github: "https://github.com/yourusername/analytics-dashboard",
    demo: "https://analytics-dashboard-demo.vercel.app",
  },
  // Add more projects...
];
```

### 2. Customize Colors & Theme

**Update your brand colors:**

Edit `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#3b82f6", // Your brand color
          foreground: "#ffffff",
        },
        // Add more custom colors...
      },
    },
  },
};
```

**Configure dark mode:**

Modify theme settings in `app/providers.tsx`

### 3. Add Your Images

1. Place images in the `/public` directory:

```
/public/
├── hero-image.jpg
├── avatar.png
└── projects/
    ├── project-1.png
    └── project-2.png
```

2. Reference them in your data files:

```typescript
image: "/projects/project-1.png";
```

### 4. Update SEO Metadata

Edit `app/layout.tsx`:

```typescript
export const metadata = {
  title: "Your Name | Full Stack Developer",
  description: "Portfolio showcasing modern web development projects...",
  openGraph: {
    title: "Your Name - Developer Portfolio",
    description: "...",
    url: "https://yourportfolio.com",
    images: ["/og-image.png"],
  },
};
```

---

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Click **Deploy**
5. Your portfolio is live! 🎉

### Alternative Platforms

- **Netlify** - Drag & drop or Git integration
- **Render** - Free static site hosting
- **Railway** - Full-stack deployment
- **Custom Server** - Use `npm run build && npm start`

### Environment Variables

If you add API integrations, create a `.env.local` file:

```env
NEXT_PUBLIC_SITE_URL=https://yoursite.com
# Add other variables as needed
```

---

## 🧪 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Create production build
npm run start    # Run production server
npm run lint     # Run ESLint checks
```

---

## 📈 SEO Optimization

This template includes comprehensive SEO features:

- ✅ Semantic HTML structure
- ✅ Optimized meta tags
- ✅ Open Graph protocol
- ✅ Twitter Card support
- ✅ Sitemap generation
- ✅ robots.txt configuration
- ✅ Structured data (JSON-LD)
- ✅ Fast Core Web Vitals

---

## 🛡 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

### What this means:

✅ **Commercial Use** - Use for personal or business portfolios  
✅ **Modification** - Customize design and functionality freely  
✅ **Distribution** - Share your modified version  
✅ **Private Use** - Use without sharing source code

⚠️ **Attribution Required** - Include original license in your code

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 💬 Support

Need help or have questions?

- **Email:** petrolesapiti@gmail.com
- **Portfolio:** [petro-lesapiti.vercel.app](https://petro-lesapiti.vercel.app/)
- **GitHub:** [@Loltolo-Lesapiti](https://github.com/Loltolo-Lesapiti)

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [TailwindCSS](https://tailwindcss.com/) - Styling framework
- [shadcn/ui](https://ui.shadcn.com/) - UI components
- [Lucide Icons](https://lucide.dev/) - Icon library
- [Vercel](https://vercel.com/) - Hosting platform

---

## 📝 Changelog

### Version 1.0.0 (2024)

- Initial release
- Next.js 16 & React 19
- TailwindCSS 4 integration
- Full TypeScript support
- Dynamic content system

---

<div align="center">

**⭐ Star this repo if you found it helpful!**

Built with ❤️ by [Petro Lesapiti](https://github.com/Loltolo-Lesapiti)

</div>
