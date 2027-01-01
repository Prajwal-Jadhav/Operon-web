import {
  LayoutDashboard,
  FolderKanban,
  Contact,
  Users,
  Wallet,
  Package,
  Headphones,
  ChartNoAxesCombined,
} from "lucide-react";
const assets = import.meta.glob<{ default: string }>("../assets/screenshots/*.png", {
  eager: true,
});
export function screenshotUrl(n: number) {
  return assets[`../assets/screenshots/screen-${String(n).padStart(2, "0")}.png`]?.default ?? "";
}
export const modules = [
  {
    name: "Workspace",
    icon: LayoutDashboard,
    description: "Give everyday work a single place to call home.",
    features: ["Dashboard", "My Work", "Calendar", "Attendance", "Worklog", "Leave", "Scheduler"],
    status: "Available in Preview",
  },
  {
    name: "Project Management",
    icon: FolderKanban,
    description: "Turn plans into organized, visible progress.",
    features: [
      "Project creation",
      "Task management",
      "Kanban boards",
      "Assignments",
      "Project tracking",
      "Reports",
    ],
    status: "Available in Preview",
  },
  {
    name: "CRM & Sales",
    icon: Contact,
    description: "See your relationships and opportunities together.",
    features: ["Leads", "Contacts", "Sales pipeline", "Quotations", "Follow-ups", "Lead API"],
    status: "In Development",
  },
  {
    name: "HR & People",
    icon: Users,
    description: "A more connected experience for your people.",
    features: [
      "Employees",
      "Leave management",
      "Attendance",
      "Documents",
      "Payroll",
      "Performance",
    ],
    status: "In Development",
  },
  {
    name: "Finance & Accounting",
    icon: Wallet,
    description: "Bring clarity to your financial operations.",
    features: [
      "Invoices",
      "Expenses",
      "Payments",
      "Banking",
      "Taxes",
      "Assets",
      "Financial reports",
    ],
    status: "In Development",
  },
  {
    name: "Inventory & Procurement",
    icon: Package,
    description: "Keep products, stock and purchasing in view.",
    features: [
      "Stock management",
      "Products",
      "Purchase orders",
      "Stock movements",
      "Reorder tracking",
    ],
    status: "In Development",
  },
  {
    name: "Support Management",
    icon: Headphones,
    description: "Bring every issue into an organized service desk.",
    features: ["Support tickets", "Ticket tracking", "Issue resolution", "SLA monitoring"],
    status: "In Development",
  },
  {
    name: "Reports & Analytics",
    icon: ChartNoAxesCombined,
    description: "Find the bigger picture behind everyday work.",
    features: [
      "Project analytics",
      "Employee analytics",
      "Task reports",
      "Worklogs",
      "Business insights",
      "Export reports",
    ],
    status: "Available in Preview",
  },
];
export const screens = [
  {
    id: 8,
    group: "Executive Dashboard",
    title: "The bigger picture. At a glance.",
    description:
      "An executive overview brings project activity, headcount, cash position and delivery velocity into one workspace.",
    features: ["Company-wide overview", "Project directory", "Executive indicators"],
  },
  {
    id: 7,
    group: "Projects",
    title: "A clear path from to-do to done.",
    description:
      "Explore a project board organized into To do, In progress, In review and Done, with task priority and due dates.",
    features: ["Kanban board", "Task priorities", "Project timeline"],
  },
  {
    id: 11,
    group: "Tasks",
    title: "Every task, in one view.",
    description:
      "A spreadsheet-style task directory shows project, status, priority, due date and assignee, with search and filters.",
    features: ["Task directory", "Status filters", "Assignments"],
  },
  {
    id: 13,
    group: "CRM",
    title: "Relationships meet visibility.",
    description:
      "The sales console presents leads, contacts, pipeline, quotations and a follow-up form.",
    features: ["Lead overview", "Pipeline navigation", "Follow-up scheduling"],
  },
  {
    id: 17,
    group: "Finance Console",
    title: "Financial clarity starts here.",
    description:
      "The accountant console organizes invoices, expenses, payments, banking, taxes, assets and reports.",
    features: ["Financial overview", "Expense approvals", "Accounting navigation"],
  },
  {
    id: 18,
    group: "HR Console",
    title: "Built around your people.",
    description:
      "A dedicated people-operations console groups employee profiles, leave, documents, payroll and performance.",
    features: ["Employee workspace", "People operations", "Payroll navigation"],
  },
  {
    id: 14,
    group: "Inventory",
    title: "Know what is moving.",
    description:
      "Stock and purchase-order views sit alongside a product directory, reorder indicators and recent stock movements.",
    features: ["Product directory", "Stock movements", "Purchase orders"],
  },
  {
    id: 5,
    group: "Attendance",
    title: "A home for the working day.",
    description:
      "The attendance screen includes a check-in area and indicators for present days, hours and face registration.",
    features: ["Check-in interface", "Attendance summary", "Face-registration indicator"],
  },
  {
    id: 4,
    group: "Attendance",
    title: "Employment and attendance together.",
    description:
      "Employment-detail fields and a recent attendance history are presented in the employee workspace. Sensitive details are masked.",
    features: ["Employment fields", "Attendance history", "Profile details"],
  },
  {
    id: 3,
    group: "Leave",
    title: "Time off, thoughtfully organized.",
    description:
      "A leave-request form offers leave types, start and end dates, a reason field and request history.",
    features: ["Leave categories", "Request form", "Leave history"],
  },
  {
    id: 12,
    group: "Reports",
    title: "A new perspective on progress.",
    description:
      "Reports show a task-status chart, weekly velocity, project and member views, a date range and export controls.",
    features: ["Task-status chart", "Weekly velocity", "Report export controls"],
  },
  {
    id: 2,
    group: "Scheduler",
    title: "Make room for repeatable work.",
    description:
      "The scheduler organizes upcoming, paused and finished schedules in a dedicated automation workspace.",
    features: ["Schedule directory", "Status tabs", "New schedule control"],
  },
  {
    id: 1,
    group: "Scheduler",
    title: "A schedule with the right context.",
    description:
      "The schedule editor includes type, delivery, title, notes, recurrence, first-run date and recipient roles.",
    features: ["Recurrence settings", "Delivery options", "Role recipients"],
  },
  {
    id: 20,
    group: "Documents",
    title: "Keep important documents together.",
    description:
      "The employee document screen provides document type, name and file upload controls, with a document list.",
    features: ["Document categories", "Upload interface", "Document directory"],
  },
  {
    id: 6,
    group: "Calendar",
    title: "See work across the calendar.",
    description:
      "A monthly team calendar combines tasks due, completed entries, blocked work and hours logged.",
    features: ["Monthly calendar", "Task due dates", "Work summary"],
  },
  {
    id: 15,
    group: "Support",
    title: "Give every issue a place.",
    description:
      "A service-desk overview shows open tickets, breached SLA and resolved indicators, with a raise-ticket control.",
    features: ["Ticket overview", "SLA indicators", "Ticket creation control"],
  },
  {
    id: 16,
    group: "Expenses",
    title: "Expenses without the scattered paperwork.",
    description:
      "The reimbursement form includes category, date, description, amount and an optional bill attachment.",
    features: ["Expense form", "Bill attachment", "Approval information"],
  },
  {
    id: 19,
    group: "Team",
    title: "One workspace. A connected team.",
    description:
      "Workspace settings show a member directory, ownership labels, invitations and pending invites.",
    features: ["Member directory", "Workspace ownership", "Invitations"],
  },
  {
    id: 21,
    group: "Governance",
    title: "An organized foundation for governance.",
    description:
      "Compliance & Exit presents separate policy, asset and exit-process tabs, with a policy creation control.",
    features: ["Policy directory", "Asset navigation", "Exit-process navigation"],
  },
  {
    id: 10,
    group: "Public Website",
    title: "The original Operon introduction.",
    description:
      "The supplied public landing-page screenshot shows the original product introduction and cream, charcoal and lime identity. Its historic sign-in controls are not active on this showcase.",
    features: ["Original landing page", "Product positioning", "Brand identity"],
  },
  {
    id: 9,
    group: "Public Website",
    title: "The original product principles.",
    description:
      "The supplied landing-page continuation presents Kanban, role-based access and team-workspace concepts. Historic privacy claims in this image are not verified by this website.",
    features: ["Original product principles", "Role-based concept", "Team-workspace concept"],
  },
];
export const roles = [
  ["CEO", "A company-wide perspective on projects, people and operations."],
  ["Super Admin", "A central workspace for platform-wide administration."],
  ["Administrator", "Coordinate workspace settings and team organization."],
  ["Project Manager", "Keep projects, boards and assignments in view."],
  ["HR Manager", "Organize employee, leave and document workflows."],
  ["Accountant", "Navigate finance, expenses and accounting views."],
  ["Sales Manager", "Bring leads, contacts and opportunities together."],
  ["Team Leader", "Coordinate team priorities and project progress."],
  ["Employee", "A focused home for work, attendance and documents."],
];
export const principles = [
  "Unified business management",
  "Role-based workspaces",
  "Centralized visibility",
  "Organized workflows",
  "Connected departments",
  "Scalable architecture",
];
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | OPERON` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | OPERON` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
