export const asas = {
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
    stack: ["Next.js 16", "React 19", "Supabase", "Recharts"],
  },
  {
    id: "al-hakim",
    image: { src: "/alhakim-today.jpg", width: 1900, height: 1000 },
    chart: { src: "/alhakim-chart.jpg", width: 1800, height: 740 },
    stack: ["Next.js 16", "React 19", "SQLite", "Drizzle"],
  },
  {
    id: "khair",
    image: { src: "/lib.png", width: 1872, height: 906 },
    stack: ["Next.js 15", "React 19", "Django", "Gemini"],
  },
];

export const projectIndex = [
  { id: "mow" },
  { id: "hook", href: "https://thehook-menu-five.vercel.app/" },
  { id: "acc", href: "https://arabic-accounting-system.vercel.app/" },
  { id: "perfume" },
  { id: "garage" },
  { id: "coffee", href: "https://coffee-shop-portfolio-nine.vercel.app/" },
  { id: "vocab", href: "https://vocabulary-tracker-taupe.vercel.app/" },
];
