// ─────────────────────────────────────────────────────────────
// EDIT THIS FILE to personalize the whole site.
// Every section (Hero, About, Skills, Experience, Projects,
// Contact) pulls its content from here — you shouldn't need to
// touch any component file just to change your info.
// ─────────────────────────────────────────────────────────────

export const siteConfig = {
  name: "Anish Sharma",
  role: "Frontend / React Developer",
  tagline: "I build fast, animated interfaces with React, Next.js & Three.js.",
  location: "Haryana, India",
  email: "anishsharma5104@gmail.com",
  // resumeUrl: "/resume.pdf",

  social: {
    github: "https://github.com/AnishHecker515",
    // linkedin: "https://linkedin.com/in/your-username",
    // twitter: "https://twitter.com/your-username",
  },

  about: `I'm a frontend-focused developer who enjoys turning interfaces into
  something people actually want to use — smooth, fast, and a little bit alive.
  I work mainly with React and Next.js, and I like pushing motion and 3D
  (Three.js, WebGL) into products without sacrificing performance. Currently
  building product features at Goodpegg.`,

  skills: [
    { name: "JavaScript (ES6+)", level: 90 },
    { name: "React.js", level: 92 },
    { name: "Next.js", level: 88 },
    { name: "Three.js / WebGL", level: 75 },
    { name: "Node.js / Express", level: 78 },
    { name: "Framer Motion / GSAP", level: 82 },
    { name: "Tailwind CSS", level: 90 },
    { name: "MongoDB", level: 70 },
    { name: "REST APIs", level: 85 },
    { name: "Git / GitHub", level: 88 },
  ],

  experience: [
    {
      company: "Goodpegg",
      role: "Frontend Developer",
      duration: "2 yrs",
      period: "2024 — Present",
      description:
        "Building and maintaining core product interfaces in React and Next.js — shipping new features, improving performance, and collaborating closely with design to bring animated, production-grade UI to life.",
      highlights: [
        "Developed reusable component systems used across the product",
        "Improved page performance and load times across key flows",
        "Worked cross-functionally with design & backend teams to ship features end-to-end",
      ],
    },
  ],

  projects: [
    {
      title: "E-Shop Three",
      description:
        "An interactive e-commerce experience with a Three.js-powered animated storefront — built with React and Next.js for a fast, immersive shopping UI.",
      tags: ["React", "Next.js", "Three.js", "E-Commerce"],
      preview: "https://e-shop-rose-three.vercel.app",
      live: "https://e-shop-rose-three.vercel.app",
      featured: true,
    },
    {
      title: "Card Forge Game",
      description:
        "A browser-based card game built with React, featuring custom animations and interactive game logic for a smooth, game-like frontend experience.",
      tags: ["React", "Game Dev", "Animation"],
      preview: "https://card-forge-game.vercel.app",
      live: "https://card-forge-game.vercel.app",
      featured: true,
    },
  ],
};
