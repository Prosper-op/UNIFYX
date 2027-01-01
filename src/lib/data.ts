export const SITE = {
  name: "UNIFYX",
  tagline: "BUILD. CONNECT. TRANSFORM.",
  strapline: "Turning Business Challenges Into Digital Solutions.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://unifyx-xi.vercel.app",
  location: "Zimbabwe",
  closing: "Technology designed around the way your business works.",
};

export const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "263780022901").replace(/[^0-9]/g, "");
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "prosperchivige2@gmail.com";
export const CONTACT_PHONE = process.env.NEXT_PUBLIC_PHONE_NUMBER || "+263790310020";
export function whatsappLink(message = "Hello UNIFYX, I would like to discuss a project for my business.") {
  if (!WHATSAPP_NUMBER) return null;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface Service {
  slug: string; title: string; icon: string; flagship?: boolean;
  short: string; description: string;
  problems: string[]; features: string[]; benefits: string[]; applications: string[];
}

export const SERVICES: Service[] = [
  {
    slug: "custom-business-management-systems", title: "Custom Business Management Systems", icon: "layers", flagship: true,
    short: "Purpose-built systems that manage your operations, records, people and reporting in one place — shaped around how your business actually works.",
    description: "Our flagship service. We analyse how your business operates today, then design and build a management system around your real workflows — instead of forcing your team to adapt to generic software that was designed for someone else. Every module, permission and report reflects your structure.",
    problems: ["Information scattered across notebooks, spreadsheets and WhatsApp messages", "No single reliable view of stock, sales, staff or cash position", "Manual processes that break down as the business grows"],
    features: ["Tailored modules for your operations (sales, stock, staff, finance, records)", "Role-based access so each employee sees only what they need", "Dashboards and reports for management decisions", "Audit trails on sensitive transactions", "Multi-branch / multi-site support where required"],
    benefits: ["One source of truth for your business", "Less duplication, fewer errors, faster work", "Visibility and control as you grow", "A system your team will actually use, because it fits how they work"],
    applications: ["Operations management systems", "Multi-branch management platforms", "Internal business portals", "Records and workflow management systems"],
  },
  {
    slug: "inventory-stock-management", title: "Inventory & Stock Management", icon: "box",
    short: "Know exactly what you have, where it is, and what is moving — with stock control built around your products and branches.",
    description: "Stock losses and surprises are rarely a people problem alone; they are usually a systems problem. We build inventory systems that track stock from receipt to sale, flag low levels, and reconcile what the system says against what is physically on the shelf.",
    problems: ["Stock shortages discovered only when a customer asks", "Shrinkage and unexplained variances between branches", "Purchasing based on guesswork instead of sales data"],
    features: ["Stock-in, transfers and adjustments with full history", "Low-stock alerts and reorder reporting", "Branch-level stock visibility", "Supplier and purchase records", "Stock valuation and movement reports"],
    benefits: ["Fewer stock-outs and less dead stock", "Clear accountability for every movement", "Purchasing decisions backed by data"],
    applications: ["Retail and wholesale stock systems", "Warehouse and depot tracking", "Fuel depot and station stock monitoring", "Parts and consumables control"],
  },
  {
    slug: "sales-financial-reporting", title: "Sales & Financial Reporting Systems", icon: "chart",
    short: "Capture sales cleanly and turn daily transactions into the financial reports your business needs to make decisions.",
    description: "From the till to the boardroom: we build sales capture and reporting systems that record every transaction once, then produce daily, weekly and monthly views of performance by branch, product, salesperson or shift — reconciled and ready to act on.",
    problems: ["Sales recorded in multiple places that never agree", "End-of-day and month-end figures taking hours to compile", "No clear picture of profitability by product or branch"],
    features: ["Sales capture linked directly to stock movement", "Shift reconciliation and cash-up reporting", "Daily / weekly / monthly performance reports", "Customer balances and statements where required", "Exportable reports for accounting"],
    benefits: ["Figures you can trust, compiled in minutes", "Early warning on underperforming branches or lines", "Cleaner handovers between shifts and managers"],
    applications: ["Retail sales management", "Fuel station sales and shift reconciliation", "Wholesale order and invoicing systems", "Management reporting dashboards"],
  },
  {
    slug: "employee-workforce-management", title: "Employee & Workforce Management", icon: "users",
    short: "Employee records, shifts, attendance and responsibilities managed professionally — with clear accountability.",
    description: "People are your biggest asset and often your hardest process to control. We build workforce systems covering employee records, departmental structure, shift and attendance tracking, and role-based permissions — so responsibilities are clear and records are always at hand.",
    problems: ["Employee records incomplete or hard to retrieve", "Shift handovers and attendance handled informally", "Unclear accountability when things go wrong"],
    features: ["Complete employee records and documents", "Shift rosters and attendance tracking", "Department and role structures", "User accounts tied to system permissions", "Staff activity and transaction audit trails"],
    benefits: ["Professional, defensible HR records", "Smoother shift handovers", "Accountability built into daily operations"],
    applications: ["Multi-shift operations (fuel, retail, security)", "Staff administration systems", "Attendance and roster management", "Internal user & permission management"],
  },
  {
    slug: "web-application-development", title: "Web Application Development", icon: "code",
    short: "Secure, fast web applications — from internal business tools to customer-facing platforms — built with modern technology.",
    description: "When a spreadsheet or off-the-shelf tool no longer fits, a custom web application gives you exactly the tool your process needs, accessible from any modern browser. We build with modern, maintainable stacks and security-conscious practices throughout.",
    problems: ["Processes that have outgrown spreadsheets", "Teams in different locations working from different files", "Off-the-shelf software that almost fits — except for the parts that matter"],
    features: ["Modern web stack (Next.js / React, TypeScript)", "Secure authentication and role-based access", "Databases designed around your data", "Responsive interfaces for desktop, tablet and phone", "APIs and integrations with existing tools"],
    benefits: ["Accessible anywhere, maintained centrally", "Built to your exact workflow", "Scalable as your business grows"],
    applications: ["Internal operations portals", "Job-card and service-desk systems", "Customer / supplier portals", "Irrigation and equipment monitoring dashboards"],
  },
  {
    slug: "business-process-automation", title: "Business Process Automation", icon: "zap",
    short: "Replace repetitive manual steps with reliable automation — approvals, alerts, reports and data flows that run themselves.",
    description: "Every business has repetitive steps that consume hours and invite errors. We identify those steps, then automate them safely: reports that compile themselves, alerts when thresholds are crossed, and approvals that move without chasing paper around an office.",
    problems: ["Hours spent compiling the same reports every week", "Important thresholds (low stock, overdue jobs) noticed too late", "Approvals stuck waiting on paper or one person's availability"],
    features: ["Scheduled and triggered reports", "Threshold alerts (stock, sales, jobs)", "Approval workflows with full history", "Data synchronisation between systems", "Notifications by email or messaging integrations"],
    benefits: ["Hours returned to your team every week", "Problems surfaced while they are still small", "Consistent processes, followed every time"],
    applications: ["Automated management reporting", "Stock and sales alerting", "Approval and requisition workflows", "Data entry elimination between systems"],
  },
  {
    slug: "website-development", title: "Website Development", icon: "globe",
    short: "Professional, fast, search-ready company websites that present your business credibly and generate enquiries.",
    description: "Your website is often the first meeting a new customer has with your business. We design and build premium corporate websites — fast, mobile-first and optimised for search — that explain what you do clearly and turn visitors into enquiries.",
    problems: ["A website that undersells a good business", "Poor mobile experience losing customers", "No enquiry mechanism — visitors have nowhere to go"],
    features: ["Mobile-first, responsive design", "SEO structure, metadata and sitemap", "Working enquiry forms and click-to-chat", "Fast loading with optimised assets", "Easy to update as your business grows"],
    benefits: ["Credibility that matches your capability", "Found by customers searching for your services", "Enquiries, not just visits"],
    applications: ["Corporate company websites", "Service and product showcases", "Project enquiry and lead-generation sites", "Landing pages for specific services"],
  },
  {
    slug: "system-integration-maintenance", title: "System Integration & Maintenance", icon: "puzzle",
    short: "Connect the tools you already use, and keep your systems secure, updated and supported long after launch.",
    description: "Software rarely lives alone. We connect systems together — so data captured once flows everywhere it is needed — and then maintain what we build: updates, security patches, backups and responsive support, so your systems stay reliable year after year.",
    problems: ["The same data typed into three different systems", "Unmaintained software becoming a security risk", "Nobody to call when something breaks"],
    features: ["API and database integrations between systems", "Data migration from spreadsheets / legacy systems", "Security updates and backup routines", "Performance monitoring and fixes", "Ongoing support and incremental improvements"],
    benefits: ["Data captured once, used everywhere", "Systems that stay secure and current", "A technology partner, not a once-off supplier"],
    applications: ["Connecting POS, stock and accounting tools", "Migrating manual records into a proper system", "Long-term support agreements", "Adding modules to existing systems"],
  },
];

export interface Industry {
  slug: string; title: string; icon: string; summary: string;
  challenges: string[]; solutions: string[];
}

export const INDUSTRIES: Industry[] = [
  {
    slug: "fuel-energy", title: "Fuel & Energy", icon: "fuel",
    summary: "Fuel stations and energy businesses run on tight margins, multiple shifts and high-value stock that must reconcile to the litre.",
    challenges: ["Pump sales, tank stock and cash rarely reconciling at shift end", "Multiple shifts and attendants with unclear accountability", "Head-office reporting delayed by manual compilation", "Stock variances discovered days later, when they are hard to investigate"],
    solutions: ["Fuel stock monitoring by tank and product", "Sales management linked to shifts and attendants", "Shift reconciliation with variance reporting", "Employee records tied to transactions", "Multi-branch reporting for management"],
  },
  {
    slug: "agriculture", title: "Agriculture", icon: "leaf",
    summary: "Farming decisions depend on timely, accurate information — from the field to the farm office.",
    challenges: ["Crop and field records kept on paper, lost or out of date", "Irrigation schedules difficult to coordinate across large areas", "Farm inputs and inventory untracked", "No clear record of operations, yields or costs per field"],
    solutions: ["Crop and field records", "Irrigation monitoring and scheduling support", "Farm operations and activity logging", "Inventory for inputs, equipment and produce", "Agricultural reporting by field, season and operation"],
  },
  {
    slug: "retail-wholesale", title: "Retail & Wholesale", icon: "cart",
    summary: "Retail and wholesale businesses live or die on stock accuracy, pricing control and knowing what is actually selling.",
    challenges: ["Stock discrepancies between system, shelf and storeroom", "Sales data scattered across tills and notebooks", "Customer credit balances hard to track", "Buying decisions made without reliable sales history"],
    solutions: ["Stock management across branches and storerooms", "Sales processing linked to stock movement", "Customer records, balances and statements", "Pricing and product management", "Daily sales and margin reporting"],
  },
  {
    slug: "automotive-repair", title: "Automotive & Repair Services", icon: "wrench",
    summary: "Workshops lose money on untracked jobs, forgotten vehicles and invoices that never get raised.",
    challenges: ["Job cards lost or incomplete — work done but not billed", "No clear view of which technician has which job", "Vehicle service history scattered or missing", "Customers not updated on progress, causing disputes"],
    solutions: ["Job cards from booking to completion", "Vehicle records and service history", "Technician assignment and job tracking", "Parts issued against jobs", "Invoicing from completed job cards"],
  },
  {
    slug: "education", title: "Education", icon: "book",
    summary: "Schools and training institutions carry heavy administrative loads that proper systems can steadily lighten.",
    challenges: ["Student records duplicated across files and spreadsheets", "Administrative processes that depend on a few key people", "Reporting to management slow and inconsistent", "Communication with parents and staff reactive"],
    solutions: ["Student records in one secure place", "Administrative process support (admissions, registers, fees records where required)", "Management reporting", "Structured communication support"],
  },
  {
    slug: "professional-services", title: "Professional Services", icon: "briefcase",
    summary: "Service businesses need clean client records, organised work and credible, professional systems behind the scenes.",
    challenges: ["Client work tracked in personal notebooks and inboxes", "No visibility on who is handling what, or what is overdue", "Hours and deliverables hard to account for", "Growth outpacing informal systems"],
    solutions: ["Client and matter records", "Work / job tracking with assignments and deadlines", "Reporting on activity and workload", "Secure document and record handling"],
  },
];

export interface Project {
  slug: string; name: string; subtitle: string; industry: string;
  kind: "UNIFYX-built system" | "Demonstration system";
  problem: string; solution: string; modules: string[]; stack: string[]; outcomes: string[];
  accent: string; preview: "fuel" | "farm" | "desk";
}

export const PROJECTS: Project[] = [
  {
    slug: "mututsvafsms", name: "MUTUTSVA FSMS", subtitle: "Fuel Station Management System",
    industry: "Fuel & Energy", kind: "UNIFYX-built system", preview: "fuel", accent: "#E8B86D",
    problem: "A fuel station operation juggling pump sales, tank stock, multiple shifts and attendants — with end-of-shift reconciliation and head-office reporting dependent on manual records that were slow to compile and hard to verify.",
    solution: "A purpose-built fuel station management system that captures sales, stock and shift activity in one controlled system: stock monitored by tank, sales tied to shifts and attendants, and management reporting available without manual compilation.",
    modules: ["Tank & fuel stock monitoring", "Sales capture by product, pump and attendant", "Shift reconciliation & variance reporting", "Employee & attendant management", "Multi-branch management reporting", "Role-based access & audit trail"],
    stack: ["Next.js / React", "TypeScript", "PostgreSQL", "Secure authentication & role-based access"],
    outcomes: ["Sales, stock and shifts recorded in one system instead of manual records", "Shift variances visible the same day, while they can still be investigated", "Management reporting compiled from system data, not re-typed figures"],
  },
  {
    slug: "ruzawi-farm", name: "RUZAWI FARM", subtitle: "Smart Irrigation & Crop Monitoring System",
    industry: "Agriculture", kind: "UNIFYX-built system", preview: "farm", accent: "#95A673",
    problem: "Large-scale farming operations where crop records, irrigation activity and field operations were difficult to coordinate and track consistently across fields and seasons.",
    solution: "A smart irrigation and crop monitoring system that brings field records, crop information and irrigation activity into one organised platform — giving the farm team a shared, current picture of operations across fields.",
    modules: ["Field & crop records", "Irrigation activity monitoring", "Farm operations logging", "Input & inventory records", "Seasonal reporting by field"],
    stack: ["Next.js / React", "TypeScript", "PostgreSQL", "Responsive field-friendly interface"],
    outcomes: ["Farm operations recorded in one structured system", "Irrigation and crop activity visible across fields in one view", "Seasonal records retained properly for planning future cycles"],
  },
  {
    slug: "unifyx-service-desk", name: "UNIFYX SERVICE DESK", subtitle: "Repair Job Management System — Demonstration",
    industry: "Automotive & Repair Services", kind: "Demonstration system", preview: "desk", accent: "#D8875A",
    problem: "Repair workshops commonly lose money through job cards that go missing, work completed but never invoiced, and customers left uninformed. This demonstration shows how a structured job-management flow addresses each of those points.",
    solution: "A demonstration repair job management system showing the full lifecycle of a repair job: customer and vehicle booking, job card creation, technician assignment, status tracking, parts usage and invoicing — with a dashboard view of workshop load.",
    modules: ["Customer & vehicle records", "Job card creation and tracking", "Technician assignment", "Job status pipeline (booked → in progress → ready)", "Parts issued per job", "Invoice generation from completed jobs"],
    stack: ["Next.js / React", "TypeScript", "PostgreSQL", "Role-based workshop workflows"],
    outcomes: ["Demonstrates how every job moves through a controlled, visible pipeline", "Shows how invoicing can be generated directly from completed work", "Illustrates the workshop-load view managers need each morning"],
  },
];

export const PROCESS = [
  { n: "01", title: "Discovery & Consultation", text: "We learn your business, your current processes and where they hurt — before proposing anything." },
  { n: "02", title: "Requirements Analysis", text: "Your needs are documented precisely: workflows, users, data, reports and constraints." },
  { n: "03", title: "Solution Design", text: "We design the system structure, screens and data flow around your requirements — for your approval." },
  { n: "04", title: "Development & Testing", text: "The system is built in stages and tested against real scenarios, not just happy paths." },
  { n: "05", title: "Deployment", text: "We launch, migrate your existing data where needed, and train your team to use it confidently." },
  { n: "06", title: "Ongoing Support", text: "Updates, security, backups and improvements — a long-term technology partnership, not a once-off sale." },
];

export const SERVICE_OPTIONS = [
  "Custom Management Systems", "Inventory Management", "Sales Management", "Employee Management",
  "Web Applications", "Website Development", "Business Automation", "Other",
];
export const BUDGET_OPTIONS = ["Under $2,500", "$2,500 – $5,000", "$5,000 – $10,000", "$10,000 – $25,000", "$25,000+", "Not sure yet — advise me"];
export const CONTACT_METHODS = ["Email", "Phone call", "WhatsApp"];
