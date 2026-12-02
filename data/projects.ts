/** One view in a project's carousel: a screenshot of the live site. */
export interface Slide {
  src: string;
  caption: string;
}

export interface Project {
  /** URL segment under /work. */
  slug: string;
  /** Card title on the homepage grid. */
  title: string;
  /** Display title on the project page. */
  shortTitle: string;
  summary: string;
  category: string;
  tech: string[];
  demo: string;
  image: string;
  slides: Slide[];
  steps: { title: string; copy: string }[];
  /** Which service the CTA sells, by its id in data/services. */
  service: string;
  cta: string;
}

/** Screenshots live at /projects/<slug>/1.webp, 2.webp… in caption order. */
const shots = (slug: string, captions: string[]): Slide[] =>
  captions.map((caption, i) => ({ src: `/projects/${slug}/${i + 1}.webp`, caption }));

export const projects: Project[] = [
  {
    slug: "photostrips",
    title: "Photostrips by dearguest",
    shortTitle: "Photostrips",
    summary: "An online store for dearguest that turns event photos into printed photostrips.",
    category: "E-commerce",
    tech: ["React", "Cloudflare Workers", "Payments"],
    demo: "https://photostrips.dearguest.my/",
    image: "/projects/photostrips.png",
    slides: shots("photostrips", ["Homepage", "Designs", "Collection and postage"]),
    steps: [
      { title: "Upload photos", copy: "Guests add their gig, festival or event shots from their phone." },
      { title: "Pick a template", copy: "Each event has its own photostrip design." },
      { title: "Pay", copy: "Checkout takes FPX, TNG or card." },
      { title: "Collect or post", copy: "Pick it up at a pop-up booth, or have it posted home." },
    ],
    service: "payments",
    cta: "Want a store like this?",
  },
  {
    slug: "awapixie",
    title: "Awapixie Camera Rental",
    shortTitle: "Awapixie",
    summary: "A camera rental site where customers check what is free and book their gear online.",
    category: "Booking system",
    tech: ["React", "TypeScript", "SQLite", "Cloudflare"],
    demo: "https://awapixie.com",
    image: "/projects/new-hero.png",
    slides: shots("awapixie", ["Homepage", "Available gear", "Customer feedback"]),
    steps: [
      { title: "Browse the gear", copy: "Cameras and lenses listed with photos and day rates." },
      { title: "Check availability", copy: "Booked dates update in real time, so nothing is double-rented." },
      { title: "Reserve", copy: "Pick dates and send the booking in a few taps." },
      { title: "Manage", copy: "The owner tracks every rental from one admin view." },
    ],
    service: "systems",
    cta: "Want a booking system like this?",
  },
  {
    slug: "uitm-schedule",
    title: "UiTM Schedule",
    shortTitle: "UiTM Schedule",
    summary: "A timetable tool that turns UiTM class schedules into a phone wallpaper.",
    category: "Web app",
    tech: ["Next.js", "Next Router", "TypeScript"],
    demo: "https://uitm-timetable.vercel.app/",
    image: "/projects/uitm-schedule.jpg",
    slides: shots("uitm-schedule", ["Homepage", "How it works", "FAQ"]),
    steps: [
      { title: "Search", copy: "Students look up their subjects and class groups." },
      { title: "Arrange", copy: "Pick the groups that fit and see clashes straight away." },
      { title: "Style", copy: "Choose colours and a layout for the timetable." },
      { title: "Export", copy: "Save it as a wallpaper sized for their phone." },
    ],
    service: "web",
    cta: "Want a web app like this?",
  },
  {
    slug: "ceritaanon",
    title: "ceritaAnon",
    shortTitle: "ceritaAnon",
    summary: "An anonymous confession board with moderation built into every post.",
    category: "Community platform",
    tech: ["React", "Node.js", "Cloudflare", "SQLite"],
    demo: "https://ceritaAnon.xyz",
    image: "/projects/cerita-Anon-sc.png",
    slides: shots("ceritaanon", ["Homepage", "Why it is safe", "On a phone"]),
    steps: [
      { title: "Write", copy: "Anyone posts a confession without signing up." },
      { title: "Moderate", copy: "Every post passes automated checks before it goes live." },
      { title: "Publish", copy: "Approved posts appear on the public feed." },
      { title: "Scale", copy: "Runs on Cloudflare, so traffic spikes cost nothing extra." },
    ],
    service: "systems",
    cta: "Want a platform like this?",
  },
  {
    slug: "herday",
    title: "HerDay cycle tracker",
    shortTitle: "HerDay",
    summary: "An installable cycle tracker that predicts periods and logs symptoms.",
    category: "PWA",
    tech: ["Next.js", "MDX", "Cloudflare", "TypeScript"],
    demo: "https://herday.xyz",
    image: "/projects/Her-Day-conv-1.png",
    slides: shots("herday", ["Welcome screen", "On a phone"]),
    steps: [
      { title: "Install", copy: "Add it to the home screen straight from the browser." },
      { title: "Log", copy: "Record periods and symptoms in a couple of taps." },
      { title: "Predict", copy: "See the next cycle forecast from past entries." },
      { title: "Offline", copy: "Works without a connection once installed." },
    ],
    service: "mobile",
    cta: "Want an app like this?",
  },
  {
    slug: "simple-weather",
    title: "Simple Weather App",
    shortTitle: "Simple Weather",
    summary: "A lightweight weather app for checking conditions in any city.",
    category: "Web app",
    tech: ["Next.js", "TypeScript"],
    demo: "https://simple-weather-app-sigma-nine.vercel.app/",
    image: "/projects/simple-weather-app.png",
    slides: shots("simple-weather", ["Homepage", "Kuala Lumpur forecast", "On a phone"]),
    steps: [
      { title: "Search", copy: "Type a city to find its weather." },
      { title: "Fetch", copy: "Live conditions come from a weather API." },
      { title: "Read", copy: "Temperature and conditions at a glance." },
      { title: "Anywhere", copy: "Responsive from phone to desktop." },
    ],
    service: "web",
    cta: "Want a web app like this?",
  },
];
