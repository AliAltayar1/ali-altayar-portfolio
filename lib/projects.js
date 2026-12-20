export const asas = {
  stack: ["React 18", "Vite", "Tailwind CSS", "Zustand", "Recharts", "REST API"],
  roles: {
    admin: ["users", "academics", "audit"],
    secretariat: ["students", "finance"],
    supervisor: ["attendance", "grades", "behaviour"],
    teacher: ["teachers", "grades", "homework"],
    accountant: ["finance"],
  },
  modules: [
    "students",
    "academics",
    "users",
    "teachers",
    "attendance",
    "grades",
    "homework",
    "behaviour",
    "news",
    "requests",
    "visits",
    "finance",
    "audit",
  ],
};

export const selectedProjects = [
  {
    id: "menuora",
    href: "https://menuora.me/",
    image: { src: "/menusaas2.png", width: 1916, height: 908 },
    stack: ["Next.js 16", "React 19", "Supabase", "Tailwind CSS", "Recharts"],
  },
  {
    id: "al-hakim",
    instagram: "https://www.instagram.com/alhakim_sy/",
    image: { src: "/alhakim-today.jpg", width: 1900, height: 1000 },
    chart: { src: "/alhakim-chart.jpg", width: 1800, height: 740 },
    shots: [
      { id: "calendar", src: "/alhakim-calendar.jpg", width: 1600, height: 1000 },
      { id: "patient", src: "/alhakim-patient.jpg", width: 1600, height: 1000 },
      { id: "invoice", src: "/alhakim-invoice.jpg", width: 1600, height: 1000 },
    ],
    stack: ["Next.js 16", "React 19", "SQLite", "Drizzle ORM", "Better Auth", "Zod", "FullCalendar", "Vitest", "Playwright"],
  },
  {
    id: "khair",
    image: { src: "/khair-home.jpg", width: 1872, height: 825 },
    dashboard: { src: "/khair-dashboard.jpg", width: 1600, height: 716 },
    stack: ["Next.js 15", "React 19", "Django", "Gemini", "Recharts"],
  },
];

// Projects with a public link show the link. The others show a screenshot instead.
export const projectIndex = [
  {
    id: "mow",
    image: { src: "/mow-library.jpg", width: 1600, height: 900 },
    stack: ["Next.js 14", "React 18", "Tailwind CSS", "Recharts", "REST API"],
  },
  {
    id: "perfume",
    image: { src: "/perfume-api.jpg", width: 1600, height: 900 },
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "pytest"],
  },
  {
    id: "garage",
    image: { src: "/garage.jpg", width: 1600, height: 808 },
    stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "acc",
    href: "https://arabic-accounting-system.vercel.app/",
    stack: ["Next.js 15", "React 19", "Supabase", "Tailwind CSS"],
  },
  {
    id: "hook",
    href: "https://thehook-menu-five.vercel.app/",
    stack: ["Next.js 16", "React 19", "Tailwind CSS"],
  },
  {
    id: "coffee",
    href: "https://coffee-shop-portfolio-nine.vercel.app/",
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "vocab",
    href: "https://vocabulary-tracker-taupe.vercel.app/",
    stack: ["Next.js 14", "React 18", "Tailwind CSS"],
  },
];
