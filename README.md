# Ashwin Chandrasekar (Ashhhh) - Creative Developer & Designer Portfolio

[![Portfolio](https://img.shields.io/badge/Portfolio-Ashwin%20Chandrasekar-blue?style=for-the-badge&logo=vercel)](https://ashhhh-portfolio.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-Its--SuperNova-black?style=for-the-badge&logo=github)](https://github.com/Its-SuperNova)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Ashwin%20Chandrasekar-blue?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/ashwin-chandrasekar)

## 🚀 About

Welcome to **Ashwin Chandrasekar's (Ashhhh)** portfolio website - a showcase of creative development and design work. This portfolio demonstrates expertise in modern web technologies, UI/UX design, and innovative digital solutions.

### 🌟 What I Do

- **Creative Development**: Building stunning, interactive web experiences
- **UI/UX Design**: Crafting intuitive and visually appealing interfaces
- **Frontend Development**: Expert in React, Next.js, TypeScript, and modern frameworks
- **Animation & Motion**: Creating smooth, engaging animations with Framer Motion and GSAP

## 🛠️ Technologies Used

### Frontend

- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **GSAP** - Professional animation library
- **Lenis** - Smooth scrolling

### Design & Tools

- **Figma** - Design and prototyping
- **Adobe Creative Suite** - Creative design tools
- **Git** - Version control
- **Vercel** - Deployment platform

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── blog/              # Blog and resources
│   ├── contact/           # Contact page
│   ├── course/            # Courses and learning
│   ├── github-contributions/ # GitHub activity
│   ├── skills/            # Skills showcase
│   └── works/             # Portfolio projects
├── components/            # Reusable components
│   ├── buttons/           # Button components
│   ├── Contact/           # Contact components
│   ├── Description/       # Description sections
│   ├── Header/            # Navigation header
│   ├── Landing/           # Landing page components
│   ├── Projects/          # Project showcases
│   └── ui/                # UI components
└── public/                # Static assets
    ├── images/            # Image assets
    ├── icons/             # Icon assets
    └── videos/            # Video assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Its-SuperNova/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Features

### ✨ Interactive Design

- Smooth animations and transitions
- Responsive design for all devices
- Modern, minimalist aesthetic
- Engaging user interactions

### 🎯 SEO Optimized

- Comprehensive meta tags
- Structured data (JSON-LD)
- Open Graph and Twitter cards
- Sitemap and robots.txt
- Semantic HTML structure

### ⚡ Performance

- Next.js App Router
- Image optimization
- Code splitting
- Fast loading times
- Lighthouse optimized

### 🎨 Creative Elements

- Custom animations
- Parallax effects
- Interactive components
- Dynamic content loading

## 📄 Pages

### Home (`/`)

- Landing page with hero section
- Project showcases
- GitHub contributions
- Contact information

### About (`/about`)

- Personal introduction
- Skills and expertise
- Professional journey
- Contact details

### Works (`/works`)

- Portfolio projects
- Case studies
- Project details
- Live demos

### Skills (`/skills`)

- Technical skills
- Design capabilities
- Technology stack
- Expertise areas

### Blog (`/blog`)

- Development tutorials
- Learning resources
- Industry insights
- Technical articles

### Contact (`/contact`)

- Contact form
- Social media links
- Professional services
- Availability status

## 🔧 Customization

### Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SITE_URL=https://ashhhh-portfolio.vercel.app
NEXT_PUBLIC_GITHUB_USERNAME=Its-SuperNova

# Ashwin LLM (server-only — never prefix these with NEXT_PUBLIC_)
GEMINI_API_KEY=your-gemini-api-key
# Optional, defaults to gemini-3.5-flash-lite
GEMINI_MODEL=gemini-3.5-flash-lite
# Optional, used when the primary model is overloaded or times out. Defaults to gemini-3.5-flash
GEMINI_FALLBACK_MODEL=gemini-3.5-flash
```

`.env.local` must sit in the project root (next to `package.json`), not in `src/`.

### Ashwin LLM (AI chatbot)

The sidebar chat ("Ashwin LLM") answers questions about Ashwin using Google Gemini via the [`@google/genai`](https://www.npmjs.com/package/@google/genai) SDK and the [Interactions API](https://ai.google.dev/gemini-api/docs/interactions).

**Setup**

1. Create an API key in [Google AI Studio](https://aistudio.google.com/apikey).
2. Add `GEMINI_API_KEY` to `.env.local` (see above). `.env*` files are git-ignored.
3. Restart `npm run dev` so Next.js picks up the new variable.
4. On Vercel, add `GEMINI_API_KEY` (and optionally `GEMINI_MODEL`) under **Project → Settings → Environment Variables**.

**How it works**

- `src/app/api/chat/route.ts` — server-side route. The API key is only read here and never sent to the browser.
- `src/lib/ashwin-llm/knowledge.ts` — the knowledge base (bio, skills, experience, services, availability, contact). Projects and case studies are pulled from `src/app/works/data/`, so new projects are picked up automatically. Edit this file to change what the bot knows.
- `src/lib/ashwin-llm/prompt.ts` — persona and grounding rules. The bot only states facts from the knowledge base and says so when something (e.g. pricing) isn't covered.
- `src/lib/ashwin-llm/validation.ts`, `limits.ts`, `rate-limit.ts` — request validation, shared limits and the rate limiter.
- `src/components/sidebar/nav/` — the existing chat UI plus the `useAshwinChat` hook. The hook lives in the sidebar wrapper, so the conversation survives closing the panel and navigating between pages.
- `src/components/smoothui/` — [SmoothUI](https://smoothui.dev) `ai-conversation` (scroll that follows new messages, with a "Jump to latest" pill) and `ai-loader` (thinking dots), restyled for the dark panel.
- Multi-turn: conversations are stateless (`store: false`), so the browser resends the history each turn. Gemini requires its earlier `thought` steps (with signatures) to be sent back unchanged, so the API returns them with each reply and the hook stores them alongside the message. If Gemini rejects them, the route retries once with plain-text history.

To try a different model, set `GEMINI_MODEL` (e.g. `gemini-3.8-flash`). See [Gemini models](https://ai.google.dev/gemini-api/docs/models) for current options.

**Safety and privacy**

- Requests are validated on the server: JSON only, max 1,000 characters per question, max 20 messages of history, alternating user/assistant turns, strictly-typed model steps, 256 KB body limit.
- Basic abuse protection: same-origin check and per-IP rate limiting (8 requests/minute, 60/hour). The limiter is in-memory, so on serverless each instance counts separately; swap in a shared store such as Upstash Redis if you need strict global limits.
- Conversations are sent with `store: false`, so Gemini doesn't retain them, and the server never logs message contents (only error metadata).
- Conversation history lives in the browser's memory only and is cleared on page reload or with **Clear chat**.

### Styling

- Modify `tailwind.config.ts` for theme customization
- Update `src/app/globals.css` for global styles
- Component-specific styles in respective files

### Content

- Update project data in `src/app/works/data/`
- Modify personal information in layout metadata
- Update images in `public/images/`

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Configure build settings
3. Deploy automatically on push

### Manual Deployment

```bash
npm run build
npm start
```

## 📊 Performance

- **Lighthouse Score**: 95+ across all metrics
- **Core Web Vitals**: Optimized
- **SEO Score**: 100/100
- **Accessibility**: WCAG 2.1 compliant

## 🤝 Contributing

While this is a personal portfolio, contributions for improvements are welcome:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Contact

- **Email**: its.ashwin.23@gmail.com
- **Phone**: (+91) 8248669086
- **GitHub**: [@Its-SuperNova](https://github.com/Its-SuperNova)
- **LinkedIn**: [Ashwin Chandrasekar](https://linkedin.com/in/ashwin-chandrasekar)
- **Portfolio**: [ashhhh-portfolio.vercel.app](https://ashhhh-portfolio.vercel.app)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Next.js** team for the amazing framework
- **Vercel** for seamless deployment
- **Framer Motion** for smooth animations
- **Tailwind CSS** for utility-first styling
- **[Rare UI](https://www.rareui.com)** for the inline AI status and streaming response in Ashwin LLM

---

**Built with ❤️ by Ashwin Chandrasekar (Ashhhh)**

_Creative Developer & Designer_
