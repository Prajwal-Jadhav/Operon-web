import { n as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as Link, p as useLocation } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { S as ArrowRight, _ as ChevronRight, a as ShieldCheck, b as ChartNoAxesCombined, c as Menu, d as LayoutDashboard, f as Headphones, g as CircleDot, i as Sparkles, l as Maximize2, m as Contact, n as Wallet, o as Package, p as FolderKanban, r as Users, s as Network, t as X, v as ChevronLeft, x as ArrowUpRight, y as Check } from "../_libs/lucide-react.mjs";
import { a as DialogOverlay$1, i as DialogDescription$1, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/site-CfLNa5fZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var Dialog = Dialog$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
var screen_01_exports = /* @__PURE__ */ __exportAll({ default: () => screen_01_default });
var screen_01_default = "/assets/screen-01-DHjPAjB0.png";
var screen_02_exports = /* @__PURE__ */ __exportAll({ default: () => screen_02_default });
var screen_02_default = "/assets/screen-02-BXcdGrYr.png";
var screen_03_exports = /* @__PURE__ */ __exportAll({ default: () => screen_03_default });
var screen_03_default = "/assets/screen-03-CjljQ1MN.png";
var screen_04_exports = /* @__PURE__ */ __exportAll({ default: () => screen_04_default });
var screen_04_default = "/assets/screen-04-DL_KW0Kf.png";
var screen_05_exports = /* @__PURE__ */ __exportAll({ default: () => screen_05_default });
var screen_05_default = "/assets/screen-05-CdmkdAeV.png";
var screen_06_exports = /* @__PURE__ */ __exportAll({ default: () => screen_06_default });
var screen_06_default = "/assets/screen-06-DVo0vxO5.png";
var screen_07_exports = /* @__PURE__ */ __exportAll({ default: () => screen_07_default });
var screen_07_default = "/assets/screen-07-CO0G57f-.png";
var screen_08_exports = /* @__PURE__ */ __exportAll({ default: () => screen_08_default });
var screen_08_default = "/assets/screen-08-CT67PNjH.png";
var screen_09_exports = /* @__PURE__ */ __exportAll({ default: () => screen_09_default });
var screen_09_default = "/assets/screen-09-DKgk5Krd.png";
var screen_10_exports = /* @__PURE__ */ __exportAll({ default: () => screen_10_default });
var screen_10_default = "/assets/screen-10-DkPdI6xg.png";
var screen_11_exports = /* @__PURE__ */ __exportAll({ default: () => screen_11_default });
var screen_11_default = "/assets/screen-11-D5gA-4P5.png";
var screen_12_exports = /* @__PURE__ */ __exportAll({ default: () => screen_12_default });
var screen_12_default = "/assets/screen-12-PfVkAPEW.png";
var screen_13_exports = /* @__PURE__ */ __exportAll({ default: () => screen_13_default });
var screen_13_default = "/assets/screen-13-BzoBv_0C.png";
var screen_14_exports = /* @__PURE__ */ __exportAll({ default: () => screen_14_default });
var screen_14_default = "/assets/screen-14-lqP5boBh.png";
var screen_15_exports = /* @__PURE__ */ __exportAll({ default: () => screen_15_default });
var screen_15_default = "/assets/screen-15-uhAmdzo_.png";
var screen_16_exports = /* @__PURE__ */ __exportAll({ default: () => screen_16_default });
var screen_16_default = "/assets/screen-16-D31SnMcz.png";
var screen_17_exports = /* @__PURE__ */ __exportAll({ default: () => screen_17_default });
var screen_17_default = "/assets/screen-17-DbuIj76f.png";
var screen_18_exports = /* @__PURE__ */ __exportAll({ default: () => screen_18_default });
var screen_18_default = "/assets/screen-18-B90DVnhI.png";
var screen_19_exports = /* @__PURE__ */ __exportAll({ default: () => screen_19_default });
var screen_19_default = "/assets/screen-19-BOZOgwnN.png";
var screen_20_exports = /* @__PURE__ */ __exportAll({ default: () => screen_20_default });
var screen_20_default = "/assets/screen-20-BG38NC79.png";
var screen_21_exports = /* @__PURE__ */ __exportAll({ default: () => screen_21_default });
var screen_21_default = "/assets/screen-21-CnmJLRr1.png";
var assets = /* #__PURE__ */ Object.assign({
	"../assets/screenshots/screen-01.png": screen_01_exports,
	"../assets/screenshots/screen-02.png": screen_02_exports,
	"../assets/screenshots/screen-03.png": screen_03_exports,
	"../assets/screenshots/screen-04.png": screen_04_exports,
	"../assets/screenshots/screen-05.png": screen_05_exports,
	"../assets/screenshots/screen-06.png": screen_06_exports,
	"../assets/screenshots/screen-07.png": screen_07_exports,
	"../assets/screenshots/screen-08.png": screen_08_exports,
	"../assets/screenshots/screen-09.png": screen_09_exports,
	"../assets/screenshots/screen-10.png": screen_10_exports,
	"../assets/screenshots/screen-11.png": screen_11_exports,
	"../assets/screenshots/screen-12.png": screen_12_exports,
	"../assets/screenshots/screen-13.png": screen_13_exports,
	"../assets/screenshots/screen-14.png": screen_14_exports,
	"../assets/screenshots/screen-15.png": screen_15_exports,
	"../assets/screenshots/screen-16.png": screen_16_exports,
	"../assets/screenshots/screen-17.png": screen_17_exports,
	"../assets/screenshots/screen-18.png": screen_18_exports,
	"../assets/screenshots/screen-19.png": screen_19_exports,
	"../assets/screenshots/screen-20.png": screen_20_exports,
	"../assets/screenshots/screen-21.png": screen_21_exports
});
function screenshotUrl(n) {
	return assets[`../assets/screenshots/screen-${String(n).padStart(2, "0")}.png`]?.default ?? "";
}
var modules = [
	{
		name: "Workspace",
		icon: LayoutDashboard,
		description: "Give everyday work a single place to call home.",
		features: [
			"Dashboard",
			"My Work",
			"Calendar",
			"Attendance",
			"Worklog",
			"Leave",
			"Scheduler"
		],
		status: "Available in Preview"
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
			"Reports"
		],
		status: "Available in Preview"
	},
	{
		name: "CRM & Sales",
		icon: Contact,
		description: "See your relationships and opportunities together.",
		features: [
			"Leads",
			"Contacts",
			"Sales pipeline",
			"Quotations",
			"Follow-ups",
			"Lead API"
		],
		status: "In Development"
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
			"Performance"
		],
		status: "In Development"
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
			"Financial reports"
		],
		status: "In Development"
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
			"Reorder tracking"
		],
		status: "In Development"
	},
	{
		name: "Support Management",
		icon: Headphones,
		description: "Bring every issue into an organized service desk.",
		features: [
			"Support tickets",
			"Ticket tracking",
			"Issue resolution",
			"SLA monitoring"
		],
		status: "In Development"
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
			"Export reports"
		],
		status: "Available in Preview"
	}
];
var screens = [
	{
		id: 8,
		group: "Executive Dashboard",
		title: "The bigger picture. At a glance.",
		description: "An executive overview brings project activity, headcount, cash position and delivery velocity into one workspace.",
		features: [
			"Company-wide overview",
			"Project directory",
			"Executive indicators"
		]
	},
	{
		id: 7,
		group: "Projects",
		title: "A clear path from to-do to done.",
		description: "Explore a project board organized into To do, In progress, In review and Done, with task priority and due dates.",
		features: [
			"Kanban board",
			"Task priorities",
			"Project timeline"
		]
	},
	{
		id: 11,
		group: "Tasks",
		title: "Every task, in one view.",
		description: "A spreadsheet-style task directory shows project, status, priority, due date and assignee, with search and filters.",
		features: [
			"Task directory",
			"Status filters",
			"Assignments"
		]
	},
	{
		id: 13,
		group: "CRM",
		title: "Relationships meet visibility.",
		description: "The sales console presents leads, contacts, pipeline, quotations and a follow-up form.",
		features: [
			"Lead overview",
			"Pipeline navigation",
			"Follow-up scheduling"
		]
	},
	{
		id: 17,
		group: "Finance Console",
		title: "Financial clarity starts here.",
		description: "The accountant console organizes invoices, expenses, payments, banking, taxes, assets and reports.",
		features: [
			"Financial overview",
			"Expense approvals",
			"Accounting navigation"
		]
	},
	{
		id: 18,
		group: "HR Console",
		title: "Built around your people.",
		description: "A dedicated people-operations console groups employee profiles, leave, documents, payroll and performance.",
		features: [
			"Employee workspace",
			"People operations",
			"Payroll navigation"
		]
	},
	{
		id: 14,
		group: "Inventory",
		title: "Know what is moving.",
		description: "Stock and purchase-order views sit alongside a product directory, reorder indicators and recent stock movements.",
		features: [
			"Product directory",
			"Stock movements",
			"Purchase orders"
		]
	},
	{
		id: 5,
		group: "Attendance",
		title: "A home for the working day.",
		description: "The attendance screen includes a check-in area and indicators for present days, hours and face registration.",
		features: [
			"Check-in interface",
			"Attendance summary",
			"Face-registration indicator"
		]
	},
	{
		id: 4,
		group: "Attendance",
		title: "Employment and attendance together.",
		description: "Employment-detail fields and a recent attendance history are presented in the employee workspace. Sensitive details are masked.",
		features: [
			"Employment fields",
			"Attendance history",
			"Profile details"
		]
	},
	{
		id: 3,
		group: "Leave",
		title: "Time off, thoughtfully organized.",
		description: "A leave-request form offers leave types, start and end dates, a reason field and request history.",
		features: [
			"Leave categories",
			"Request form",
			"Leave history"
		]
	},
	{
		id: 12,
		group: "Reports",
		title: "A new perspective on progress.",
		description: "Reports show a task-status chart, weekly velocity, project and member views, a date range and export controls.",
		features: [
			"Task-status chart",
			"Weekly velocity",
			"Report export controls"
		]
	},
	{
		id: 2,
		group: "Scheduler",
		title: "Make room for repeatable work.",
		description: "The scheduler organizes upcoming, paused and finished schedules in a dedicated automation workspace.",
		features: [
			"Schedule directory",
			"Status tabs",
			"New schedule control"
		]
	},
	{
		id: 1,
		group: "Scheduler",
		title: "A schedule with the right context.",
		description: "The schedule editor includes type, delivery, title, notes, recurrence, first-run date and recipient roles.",
		features: [
			"Recurrence settings",
			"Delivery options",
			"Role recipients"
		]
	},
	{
		id: 20,
		group: "Documents",
		title: "Keep important documents together.",
		description: "The employee document screen provides document type, name and file upload controls, with a document list.",
		features: [
			"Document categories",
			"Upload interface",
			"Document directory"
		]
	},
	{
		id: 6,
		group: "Calendar",
		title: "See work across the calendar.",
		description: "A monthly team calendar combines tasks due, completed entries, blocked work and hours logged.",
		features: [
			"Monthly calendar",
			"Task due dates",
			"Work summary"
		]
	},
	{
		id: 15,
		group: "Support",
		title: "Give every issue a place.",
		description: "A service-desk overview shows open tickets, breached SLA and resolved indicators, with a raise-ticket control.",
		features: [
			"Ticket overview",
			"SLA indicators",
			"Ticket creation control"
		]
	},
	{
		id: 16,
		group: "Expenses",
		title: "Expenses without the scattered paperwork.",
		description: "The reimbursement form includes category, date, description, amount and an optional bill attachment.",
		features: [
			"Expense form",
			"Bill attachment",
			"Approval information"
		]
	},
	{
		id: 19,
		group: "Team",
		title: "One workspace. A connected team.",
		description: "Workspace settings show a member directory, ownership labels, invitations and pending invites.",
		features: [
			"Member directory",
			"Workspace ownership",
			"Invitations"
		]
	},
	{
		id: 21,
		group: "Governance",
		title: "An organized foundation for governance.",
		description: "Compliance & Exit presents separate policy, asset and exit-process tabs, with a policy creation control.",
		features: [
			"Policy directory",
			"Asset navigation",
			"Exit-process navigation"
		]
	},
	{
		id: 10,
		group: "Public Website",
		title: "The original Operon introduction.",
		description: "The supplied public landing-page screenshot shows the original product introduction and cream, charcoal and lime identity. Its historic sign-in controls are not active on this showcase.",
		features: [
			"Original landing page",
			"Product positioning",
			"Brand identity"
		]
	},
	{
		id: 9,
		group: "Public Website",
		title: "The original product principles.",
		description: "The supplied landing-page continuation presents Kanban, role-based access and team-workspace concepts. Historic privacy claims in this image are not verified by this website.",
		features: [
			"Original product principles",
			"Role-based concept",
			"Team-workspace concept"
		]
	}
];
var roles = [
	["CEO", "A company-wide perspective on projects, people and operations."],
	["Super Admin", "A central workspace for platform-wide administration."],
	["Administrator", "Coordinate workspace settings and team organization."],
	["Project Manager", "Keep projects, boards and assignments in view."],
	["HR Manager", "Organize employee, leave and document workflows."],
	["Accountant", "Navigate finance, expenses and accounting views."],
	["Sales Manager", "Bring leads, contacts and opportunities together."],
	["Team Leader", "Coordinate team priorities and project progress."],
	["Employee", "A focused home for work, attendance and documents."]
];
var principles = [
	"Unified business management",
	"Role-based workspaces",
	"Centralized visibility",
	"Organized workflows",
	"Connected departments",
	"Scalable architecture"
];
function pageHead(title, description) {
	return { meta: [
		{ title: `${title} | OPERON` },
		{
			name: "description",
			content: description
		},
		{
			property: "og:title",
			content: `${title} | OPERON`
		},
		{
			property: "og:description",
			content: description
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] };
}
var navigation = [
	["Home", "/"],
	["Platform", "/platform"],
	["Features", "/features"],
	["Solutions", "/solutions"],
	["Product Tour", "/product-tour"],
	["About", "/about"],
	["Contact", "/contact"]
];
function Brand() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "brand",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "brand-mark",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/operon-icon-transparent.png",
					alt: "",
					"aria-hidden": "true"
				})
			}),
			"operon",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "brand-dot",
				children: "."
			})
		]
	});
}
function Header() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const pathname = useLocation({ select: (l) => l.pathname });
	(0, import_react.useEffect)(() => setOpen(false), [pathname]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "site-header",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "header-inner",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					"aria-label": "Operon home",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					"aria-label": "Main navigation",
					className: open ? "main-nav is-open" : "main-nav",
					children: navigation.map(([name, to]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to,
						activeProps: { className: "nav-active" },
						activeOptions: { exact: true },
						children: name
					}, to))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/platform",
					className: "button button-dark nav-cta",
					children: ["Explore Platform ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 15 })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "menu-button",
					"aria-label": open ? "Close menu" : "Open menu",
					"aria-expanded": open,
					onClick: () => setOpen(!open),
					children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
				})
			]
		})
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "site-footer",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "footer-top",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"One platform. Every team.",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"Complete business visibility."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "footer-company",
						children: "A product by Prajwal."
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { children: "Platform" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/platform",
						children: "Platform overview"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/features",
						children: "Features"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/product-tour",
						children: "Product tour"
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { children: "Company" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/about",
						children: "About Prajwal"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/solutions",
						children: "Solutions"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/contact",
						children: "Contact us"
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "footer-note",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "eyebrow",
							children: "BUILDING WHAT’S NEXT"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Better business starts",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"with connection."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "status",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), " Product in development"]
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "footer-bottom",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
				"© ",
				(/* @__PURE__ */ new Date()).getFullYear(),
				" Prajwal. All rights reserved."
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/privacy",
				children: "Privacy Policy"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/terms",
				children: "Terms & Conditions"
			})] })]
		})]
	});
}
function SectionHeading({ label, title, description }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "section-heading",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "eyebrow",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
					" ",
					label
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: title }),
			description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: description })
		]
	});
}
function BrowserFrame({ id, hero = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: hero ? "browser-frame hero-browser" : "browser-frame",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "browser-toolbar",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "browser-dots",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 12 }),
					" Operon /",
					" ",
					screens.find((s) => s.id === id)?.group ?? "Workspace"
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "browser-preview",
					children: "PRODUCT PREVIEW"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: screenshotUrl(id),
			alt: `Operon ${screens.find((s) => s.id === id)?.group ?? "product"} screenshot`,
			loading: hero ? "eager" : "lazy",
			fetchPriority: hero ? "high" : "auto",
			width: 1918,
			height: 937
		})]
	});
}
function ModuleGrid({ detailed = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "module-grid",
		children: modules.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/product-tour",
			search: { module: m.name === "Workspace" ? "Executive Dashboard" : m.name === "Project Management" ? "Projects" : m.name === "CRM & Sales" ? "CRM" : m.name === "HR & People" ? "HR Console" : m.name === "Finance & Accounting" ? "Finance Console" : m.name === "Inventory & Procurement" ? "Inventory" : m.name === "Support Management" ? "Support" : "Reports" },
			className: "module-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "module-top",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "module-icon " + (i === 0 ? "lime-icon" : ""),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(m.icon, { size: 23 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 18 })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: m.name }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: m.description }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "module-features",
					children: [m.features.slice(0, detailed ? void 0 : 3).map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: f }, f)), !detailed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"+",
						m.features.length - 3,
						" more"
					] })]
				}),
				detailed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "status small",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), m.status]
				})
			]
		}, m.name))
	});
}
function Gallery({ module, onModule }) {
	const [index, setIndex] = (0, import_react.useState)(0);
	const [large, setLarge] = (0, import_react.useState)(false);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setReady(true), []);
	(0, import_react.useEffect)(() => setIndex(0), [module]);
	const groups = [...new Set(screens.map((s) => s.group))];
	const filtered = screens.filter((s) => s.group === module);
	const screen = filtered[index] ?? filtered[0] ?? screens[0];
	const move = (step) => setIndex((index + step + filtered.length) % filtered.length);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "gallery",
		"data-testid": ready ? "gallery-ready" : "gallery-loading",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "gallery-tabs",
				"aria-label": "Product modules",
				children: groups.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => onModule(g),
					className: module === g ? "gallery-tab selected" : "gallery-tab",
					"aria-pressed": module === g,
					children: g
				}, g))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "gallery-display",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrowserFrame, { id: screen.id }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "expand-button",
					"aria-label": "Enlarge screenshot",
					onClick: () => setLarge(true),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { size: 18 })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "gallery-caption",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "eyebrow",
						children: screen.group
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: screen.title }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: screen.description }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "feature-checks",
						children: screen.features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 13 }), f] }, f))
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "gallery-controls",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							index + 1,
							" / ",
							filtered.length
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							"aria-label": "Previous screenshot",
							onClick: () => move(-1),
							disabled: filtered.length < 2,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 19 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							"aria-label": "Next screenshot",
							onClick: () => move(1),
							disabled: filtered.length < 2,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 19 })
						})
					]
				})]
			}),
			filtered.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "thumbnails",
				children: filtered.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					"aria-label": `View ${s.title}`,
					"aria-pressed": i === index,
					onClick: () => setIndex(i),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: screenshotUrl(s.id),
						alt: s.title,
						loading: "lazy"
					})
				}, s.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "preview-disclaimer",
				children: "Actual product screenshots · Sensitive details masked · Preview interface, not a live application"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: large,
				onOpenChange: setLarge,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "screenshot-dialog",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: [screen.group, " — Product preview"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: screen.description }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: screenshotUrl(screen.id),
							alt: screen.title
						})
					]
				})
			})
		]
	});
}
function RoleSection({ full = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "role-section section",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "role-copy",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						label: "BUILT FOR EVERY TEAM",
						title: "Every role has its own workspace.",
						description: "Different responsibilities. Shared context. Operon’s vision is a focused workspace for every role, connected to the same business."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "role-chips",
						children: roles.map(([r]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: r }, r))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/solutions",
						className: "text-link",
						children: ["Find your workspace ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 17 })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "role-visual",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "role-orbit" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "role-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "brand-mark",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/operon-icon-transparent.png",
								alt: "",
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
							"One connected",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"platform"
						] })]
					}),
					[
						["CEO", "top"],
						["Project Manager", "left"],
						["HR Manager", "right"],
						["Accountant", "bottom-left"],
						["Employee", "bottom-right"]
					].map(([r, pos]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "orbit-card " + pos,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleDot, { size: 16 }), r]
					}, r))
				]
			}),
			full && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "role-detail-grid",
				children: roles.map(([r, d]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, { size: 21 }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: r }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: d }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "status small",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), "Workspace concept · In Development"]
					})
				] }, r))
			})
		]
	});
}
function DevelopmentStatus() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "development section",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "eyebrow",
				children: "TRANSPARENT BY DESIGN"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
				"A vision in motion.",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"Built one step at a time."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Operon is actively under development. Explore the current interface and see where we’re heading." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "fine-print",
				children: "“Available in Preview” means a supplied interface can be explored here. It does not certify a working production feature."
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "status-list",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "status",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), "Available in Preview"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Workspace views, project boards and reports" })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "status in-development",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), "In Development"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "CRM, finance, HR, inventory and support workflows" })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "status planned",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), "Planned"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Commercial availability and broader platform rollout" })] })
			]
		})]
	});
}
function FinalCTA() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "final-cta",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "eyebrow",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 15 }), " BETTER TOGETHER"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
				"One platform.",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"Countless possibilities."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Discover how Operon is bringing modern business operations together." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "button-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/product-tour",
					className: "button button-lime",
					children: ["Explore Operon ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 17 })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/contact",
					className: "button button-outline-light",
					children: ["Contact Us ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 17 })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "cta-grid" })
		]
	});
}
function Principles() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "principle-grid",
		children: principles.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "principle-number",
				children: ["0", i + 1]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: p }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: [
				"One product vision for projects, people, sales and operations.",
				"Purpose-built views centered on the work each team does.",
				"An executive interface designed to bring the bigger picture together.",
				"Structured boards, directories and calendars instead of scattered views.",
				"A shared platform concept across business departments.",
				"A modular approach designed to grow with the product."
			][i] })
		] }, p))
	});
}
//#endregion
export { Gallery as a, Principles as c, pageHead as d, screens as f, Footer as i, RoleSection as l, DevelopmentStatus as n, Header as o, FinalCTA as r, ModuleGrid as s, BrowserFrame as t, SectionHeading as u };
