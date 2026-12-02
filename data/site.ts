export const site = {
  name: "Muhammad Shahzeb",
  handle: "shahzeb149",
  role: "Full-stack and AI backend developer",
  url: "https://shahzeb149.dev",
  email: "muhammadshahzeb149@gmail.com", // swap for hello@shahzeb149.dev once Zoho is set up
  cal: process.env.NEXT_PUBLIC_CAL_LINK ?? "shahzeb149/intro", // your Cal.com username/event slug
  formspree: "https://formspree.io/f/YOUR_ID", // your Formspree endpoint
  links: {
    LinkedIn: "https://www.linkedin.com/in/shahzeb149",
    GitHub: "https://github.com/shahzeb149", // verify this URL
  },
};

export const services = [
  {
    title: "Startup SaaS products",
    text: "I take your idea from scope to launch: multi-tenant architecture, auth, subscriptions, admin panels and deployment, like EzBazaar and my Real Estate CRM.",
  },
  {
    title: "Business automation",
    text: "Replace manual work with automated workflows: WhatsApp ordering, lead follow-ups, reports, invoicing and data entry, built around how your team already works.",
  },
  {
    title: "AI document systems",
    text: "RAG applications with hybrid retrieval, cited answers, summaries and quiz generation over PDF, DOCX and PPTX files.",
  },
  {
    title: "APIs and web apps",
    text: "REST backends with Django REST Framework, FastAPI or Node.js, and fast, responsive front ends in React and Next.js.",
  },
];

// Placeholder prices: set your own rates
export const pricing = [
  {
    name: "Business website",
    price: "$300",
    note: "starting from",
    time: "1-2 weeks",
    items: [
      "Up to 5 responsive pages",
      "SEO basics and fast loading",
      "Contact form and WhatsApp button",
      "Deployed on your domain",
    ],
  },
  {
    name: "Business automation",
    price: "$150",
    note: "per workflow, from",
    time: "3-7 days",
    items: [
      "Automate orders, leads or reports",
      "WhatsApp and email integration",
      "Dashboards and spreadsheets sync",
      "Short handover and documentation",
    ],
  },
  {
    name: "SaaS MVP",
    price: "$2,000",
    note: "starting from",
    time: "4-8 weeks",
    featured: true,
    items: [
      "Multi-tenant architecture",
      "Authentication and roles (RBAC)",
      "Subscription plans and admin panel",
      "Django + Next.js + PostgreSQL",
      "Deployment and 30 days of support",
    ],
  },
];

export type Project = {
  year: string;
  title: string;
  text: string;
  stack: string[];
  link?: string;
  status?: string;
};
export const projects: Project[] = [
  {
    year: "2026",
    title: "EzBazaar",
    status: "In progress",
    text: "Multi-tenant e-commerce SaaS where small businesses create online stores, with product management, customizable storefronts, subscription plans and WhatsApp ordering.",
    stack: ["Django", "Next.js", "TypeScript", "PostgreSQL"],
  },
  {
    year: "2026",
    title: "Real Estate CRM",
    status: "In progress",
    text: "Multi-tenant CRM for real estate agencies to manage properties, leads, clients and sales, with RBAC and agency-level data isolation.",
    stack: ["Django", "Next.js", "Tailwind", "PostgreSQL"],
  },
  {
    year: "2026",
    title: "Freshest PK",
    text: "Online grocery shopping platform with WhatsApp ordering.",
    stack: ["Web", "WhatsApp"],
    link: "https://www.freshestpk.com",
  },
  {
    year: "2026",
    title: "IntelliChat",
    text: "Document intelligence platform. Hybrid retrieval (ChromaDB, BM25, cross-encoder reranking) powers cited Q&A, summaries, quiz generation and AI answer evaluation.",
    stack: ["FastAPI", "Next.js", "Gemini", "ChromaDB"],
  },
  {
    year: "2025",
    title: "Travel App",
    text: "Travel application integrating flight and hotel APIs, with role-based administration.",
    stack: ["APIs", "RBAC"],
    link: "https://travelapp.co.uk",
  },
  {
    year: "2025",
    title: "Campus Management System",
    text: "Campus operations system with role-based access control.",
    stack: ["MongoDB", "Express", "React", "Node.js"],
  },
];

export const experience = [
  {
    role: "Associate Software Engineer",
    org: "JSK Logics, Islamabad",
    period: "Oct 2026 - now",
    points: [
      "Building a Real Estate CRM SaaS with Django, Next.js, TypeScript, Tailwind CSS and PostgreSQL.",
      "Designing REST APIs and business logic for properties, leads, clients and sales.",
      "Implementing authentication, RBAC and multi-tenant architecture for multiple agencies.",
    ],
  },
  {
    role: "MERN Stack Developer",
    org: "Auroxa Tech, Rawalpindi",
    period: "Oct 2024 - Jan 2025",
    points: [
      "Built full-stack features with MongoDB, Express.js, React and Node.js.",
      "Designed REST APIs and implemented JWT authentication and authorisation.",
      "Worked in Git and GitHub with team code reviews.",
    ],
  },
];

export const skills: Record<string, string[]> = {
  Languages: ["Python", "TypeScript", "JavaScript", "Java", "C++"],
  Backend: [
    "Django",
    "Django REST Framework",
    "FastAPI",
    "Node.js",
    "Express.js",
  ],
  Frontend: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
  Databases: ["PostgreSQL", "MySQL", "MongoDB", "ChromaDB"],
  "AI and retrieval": [
    "RAG",
    "Semantic search",
    "BM25",
    "Sentence Transformers",
    "LLM integration",
  ],
  Tools: ["Git", "GitHub", "Postman", "Swagger"],
};
