import shotsJson from "./shots.json";

export const stats = [
  { n: 20, suffix: "+", label: "Websites built" },
  { n: 3, suffix: "", label: "Software systems" },
  { n: 2, suffix: "", label: "Client systems in daily use" },
  { n: 20, suffix: "K+", label: "Employees load-tested (EMS)" },
];

export const skills = [
  { title: "Frontend", items: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Recharts"] },
  { title: "Backend", items: ["ASP.NET Core MVC", "Node.js", "REST APIs", "SignalR", "JWT and RBAC"] },
  { title: "Data and Tools", items: ["MySQL", "Prisma", "Entity Framework Core", "Git and GitHub", "Vercel", "Electron"] },
];

export const marquee = ["Next.js", "React", "TypeScript", "ASP.NET Core", "Node.js", "MySQL", "Prisma", "SignalR"];

const e = "/images/software/ems/";
const c = "/images/software/clinic/";

export const software = [
  {
    name: "Employee Management System",
    type: "HR and Payroll Platform",
    client: "",
    desc: "One self-hosted platform for HR, attendance, leave, payroll and real-time chat, with Admin, HR and Employee portals, two-factor login and a full audit trail.",
    metrics: [
      { v: "20,000+", l: "employees load-tested" },
      { v: "514 ms", l: "median dashboard load" },
      { v: "3", l: "role-based portals" },
    ],
    tags: ["ASP.NET Core", "EF Core", "SignalR", "MySQL"],
    link: "",
    shots: [
      { src: e + "dashboard.webp", label: "Admin dashboard" },
      { src: e + "analytics.webp", label: "Workforce analytics" },
      { src: e + "employees.webp", label: "Employee records" },
      { src: e + "org-chart.webp", label: "Organization chart" },
      { src: e + "attendance.webp", label: "Monthly attendance sheet" },
      { src: e + "payroll.webp", label: "Payroll workflow" },
      { src: e + "branding.webp", label: "Document branding" },
    ],
  },
  {
    name: "Clinic Management System",
    type: "Reception and Pharmacy",
    client: "National Diabetic Clinic",
    desc: "Patient token queue, fee collection and printable slips, plus pharmacy billing, stock and expiry tracking. Packaged as a Windows app with automated daily backups.",
    metrics: [
      { v: "2", l: "departments, strict roles" },
      { v: "11", l: "database tables" },
      { v: "Daily", l: "automated MySQL backups" },
    ],
    tags: ["Next.js 15", "React 19", "Prisma", "MySQL", "Electron"],
    link: "",
    shots: [
      { src: c + "entry.webp", label: "Role-based entry" },
      { src: c + "reception.webp", label: "Reception dashboard" },
      { src: c + "records.webp", label: "Patient records" },
      { src: c + "pharmacy.webp", label: "Pharmacy dashboard" },
      { src: c + "billing.webp", label: "Smart billing" },
      { src: c + "medicines.webp", label: "Medicines and stock" },
      { src: c + "sales.webp", label: "Sales records" },
    ],
  },
  {
    name: "Ajab Khan & Sons",
    type: "Fruit Commission ERP",
    client: "",
    desc: "Replaced a paper-based wholesale billing process with a full-stack ERP, with editable rule-based deductions across multiple commission tiers. The client still uses it daily.",
    metrics: [
      { v: "Hours → minutes", l: "billing time" },
      { v: "Daily", l: "client usage" },
    ],
    tags: ["Next.js", "Prisma", "MySQL"],
    link: "https://fruit-erp-jade.vercel.app",
    shots: ((shotsJson as Record<string, { src: string; label: string }[]>)["fruit-erp"] ?? []),
  },
];

// cat: Food | Beauty | Dental | Business
// CHECK: names/categories of greyblend, premiumden, aquarena, schober
export const sites = [
  { slug: "dukanah", name: "Dukanah Cafe", cat: "Food", url: "https://dukanah-cafe-website.vercel.app/", note: "Menu display and location integration" },
  { slug: "alina", name: "Alina Salon", cat: "Beauty", url: "https://alina-salon-website.vercel.app/", note: "Service catalog and booking UI" },
  { slug: "cork", name: "Cork Dental Care", cat: "Dental", url: "https://cork-dental-clinic.vercel.app/", note: "Service listings and appointment booking" },
  { slug: "lily", name: "Lily House Café", cat: "Food", url: "https://lily-restaurant-vxvu.vercel.app/", note: "Cafe website" },
  { slug: "mosavali", name: "Mosavali Doha Restaurant", cat: "Food", url: "https://mosavali-doha-restaurant-website.vercel.app/", note: "Menu, reservations and gallery" },
  { slug: "omigloss", name: "Omigloss Premium Salon", cat: "Beauty", url: "https://omigloss-premium-salon-website.vercel.app/", note: "Treatment packages and customer reviews" },
  { slug: "camping", name: "Camping Stüberl Waidring", cat: "Business", url: "https://camping-stberl-waidring-website.vercel.app/", note: "Accommodation listings and inquiry form" },
  { slug: "schlnken", name: "Schlünken Electrical", cat: "Business", url: "https://schlnken-electrical-website.vercel.app/", note: "Project showcase and inquiry forms" },
  { slug: "film", name: "Film Maker Portfolio", cat: "Business", url: "https://film-maker-portfolio-eight.vercel.app/", note: "Cinematic portfolio website" },
  { slug: "flavors", name: "Flavors Cafe and Restaurant", cat: "Food", url: "https://flavors-cafe.vercel.app/", note: "Cafe and restaurant website" },
  { slug: "aquarena", name: "Restaurant Aquarena", cat: "Food", url: "https://aquarena-website-design.vercel.app/", note: "Restaurant website" },
  { slug: "cafederbl", name: "Café Derbl", cat: "Food", url: "https://caf-derbl-website.vercel.app/", note: "Cafe website" },
  { slug: "pars", name: "Pars Hairstyling", cat: "Beauty", url: "https://pars-hairstyling-landing-page.vercel.app/", note: "Landing page" },
  { slug: "newlook", name: "New Look Hair Salon", cat: "Beauty", url: "https://new-look-salon.vercel.app/", note: "Salon website" },
  { slug: "greyblend", name: "Grey Blending Specialist", cat: "Beauty", url: "https://grey-blending.vercel.app/", note: "Salon website" },
  { slug: "smile", name: "Smiles Dental", cat: "Dental", url: "https://smile-dental-clinic-three.vercel.app/", note: "Dental clinic website" },
  { slug: "zahn", name: "Zahnarztpraxis Dr. Weiss", cat: "Dental", url: "https://zahnarztpraxis-dr-weiss.vercel.app/", note: "Dental practice website" },
  { slug: "schober", name: "Dr. Christian Schober", cat: "Dental", url: "https://schober-dr-christian-u-gabriele-zah.vercel.app/", note: "Dental and oral surgery practice" },
  { slug: "premiumden", name: "Dr. Udo Gradenegger", cat: "Dental", url: "https://imshaharyarkhan444-ctrl-premium-den.vercel.app/", note: "Dental and oral surgery practice" },
  { slug: "cleaning", name: "Cleanora", cat: "Business", url: "https://cleaaning-compnay.vercel.app/", note: "Cleaning services website" },
  { slug: "khareedlo", name: "Khareedlo", cat: "Business", url: "https://khareedlo-frontend.vercel.app/", note: "E-commerce platform, final year project" },
];

export const experience = [
  {
    when: "Sep 10 – Oct 22, 2026 · 6 weeks",
    role: "Software Engineer Intern",
    org: "Pak-Qatar Family Takaful, IT and Systems Department",
    text: "Supported and maintained the corporate website and assisted the IT team with daily support and troubleshooting at the Karachi head office.",
  },
  {
    when: "2025 – Present",
    role: "Freelance Full-Stack Developer",
    org: "Karachi, Pakistan (Remote)",
    text: "Designed, built and deployed business apps with Next.js, TypeScript, Prisma and MySQL, plus responsive client websites. Handled requirements, database design, deployment and handover.",
  },
  {
    when: "2022 – 2026",
    role: "BS in Computer Science",
    org: "Iqra University, Karachi",
    text: "Final year project: Khareedlo, an e-commerce platform built with React.js.",
  },
];