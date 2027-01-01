import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Menu,
  X,
  ShieldCheck,
  Network,
  CircleDot,
  Sparkles,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { modules, screens, screenshotUrl, roles, principles } from "@/lib/product";
const navigation = [
  ["Home", "/"],
  ["Platform", "/platform"],
  ["Features", "/features"],
  ["Solutions", "/solutions"],
  ["Product Tour", "/product-tour"],
  ["About", "/about"],
  ["Contact", "/contact"],
] as const;
export function Brand() {
  return (
    <span className="brand">
      <span className="brand-mark">
        <img src="/operon-icon-transparent.png" alt="" aria-hidden="true" />
      </span>
      operon<span className="brand-dot">.</span>
    </span>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useLocation({ select: (l) => l.pathname });
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" aria-label="Operon home">
          <Brand />
        </Link>
        <nav aria-label="Main navigation" className={open ? "main-nav is-open" : "main-nav"}>
          {navigation.map(([name, to]) => (
            <Link
              key={to}
              to={to}
              activeProps={{ className: "nav-active" }}
              activeOptions={{ exact: true }}
            >
              {name}
            </Link>
          ))}
        </nav>
        <Link to="/platform" className="button button-dark nav-cta">
          Explore Platform <ArrowUpRight size={15} />
        </Link>
        <button
          className="menu-button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <Link to="/">
            <Brand />
          </Link>
          <p>
            One platform. Every team.
            <br />
            Complete business visibility.
          </p>
          <span className="footer-company">A product by Prajwal.</span>
        </div>
        <div>
          <h4>Platform</h4>
          <Link to="/platform">Platform overview</Link>
          <Link to="/features">Features</Link>
          <Link to="/product-tour">Product tour</Link>
        </div>
        <div>
          <h4>Company</h4>
          <Link to="/about">About Prajwal</Link>
          <Link to="/solutions">Solutions</Link>
          <Link to="/contact">Contact us</Link>
        </div>
        <div className="footer-note">
          <span className="eyebrow">BUILDING WHAT’S NEXT</span>
          <p>
            Better business starts
            <br />
            with connection.
          </p>
          <span className="status">
            <i /> Product in development
          </span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Prajwal. All rights reserved.</span>
        <div>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
        </div>
      </div>
    </footer>
  );
}
export function SectionHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">
        <span /> {label}
      </span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
export function BrowserFrame({ id, hero = false }: { id: number; hero?: boolean }) {
  return (
    <div className={hero ? "browser-frame hero-browser" : "browser-frame"}>
      <div className="browser-toolbar">
        <div className="browser-dots">
          <i />
          <i />
          <i />
        </div>
        <span>
          <ShieldCheck size={12} /> Operon /{" "}
          {screens.find((s) => s.id === id)?.group ?? "Workspace"}
        </span>
        <span className="browser-preview">PRODUCT PREVIEW</span>
      </div>
      <img
        src={screenshotUrl(id)}
        alt={`Operon ${screens.find((s) => s.id === id)?.group ?? "product"} screenshot`}
        loading={hero ? "eager" : "lazy"}
        fetchPriority={hero ? "high" : "auto"}
        width={1918}
        height={937}
      />
    </div>
  );
}
export function ModuleGrid({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className="module-grid">
      {modules.map((m, i) => (
        <Link
          to="/product-tour"
          search={{
            module:
              m.name === "Workspace"
                ? "Executive Dashboard"
                : m.name === "Project Management"
                  ? "Projects"
                  : m.name === "CRM & Sales"
                    ? "CRM"
                    : m.name === "HR & People"
                      ? "HR Console"
                      : m.name === "Finance & Accounting"
                        ? "Finance Console"
                        : m.name === "Inventory & Procurement"
                          ? "Inventory"
                          : m.name === "Support Management"
                            ? "Support"
                            : "Reports",
          }}
          className="module-card"
          key={m.name}
        >
          <div className="module-top">
            <span className={"module-icon " + (i === 0 ? "lime-icon" : "")}>
              <m.icon size={23} />
            </span>
            <ArrowUpRight size={18} />
          </div>
          <h3>{m.name}</h3>
          <p>{m.description}</p>
          <div className="module-features">
            {m.features.slice(0, detailed ? undefined : 3).map((f) => (
              <span key={f}>{f}</span>
            ))}
            {!detailed && <span>+{m.features.length - 3} more</span>}
          </div>
          {detailed && (
            <span className="status small">
              <i />
              {m.status}
            </span>
          )}
        </Link>
      ))}
    </div>
  );
}
export function Gallery({ module, onModule }: { module: string; onModule: (s: string) => void }) {
  const [index, setIndex] = useState(0);
  const [large, setLarge] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  useEffect(() => setIndex(0), [module]);
  const groups = [...new Set(screens.map((s) => s.group))];
  const filtered = screens.filter((s) => s.group === module);
  const screen = filtered[index] ?? filtered[0] ?? screens[0]!;
  const move = (step: number) => setIndex((index + step + filtered.length) % filtered.length);
  return (
    <div className="gallery" data-testid={ready ? "gallery-ready" : "gallery-loading"}>
      <div className="gallery-tabs" aria-label="Product modules">
        {groups.map((g) => (
          <button
            key={g}
            onClick={() => onModule(g)}
            className={module === g ? "gallery-tab selected" : "gallery-tab"}
            aria-pressed={module === g}
          >
            {g}
          </button>
        ))}
      </div>
      <div className="gallery-display">
        <BrowserFrame id={screen.id} />
        <button
          className="expand-button"
          aria-label="Enlarge screenshot"
          onClick={() => setLarge(true)}
        >
          <Maximize2 size={18} />
        </button>
      </div>
      <div className="gallery-caption">
        <div>
          <span className="eyebrow">{screen.group}</span>
          <h3>{screen.title}</h3>
          <p>{screen.description}</p>
          <div className="feature-checks">
            {screen.features.map((f) => (
              <span key={f}>
                <Check size={13} />
                {f}
              </span>
            ))}
          </div>
        </div>
        <div className="gallery-controls">
          <span>
            {index + 1} / {filtered.length}
          </span>
          <button
            aria-label="Previous screenshot"
            onClick={() => move(-1)}
            disabled={filtered.length < 2}
          >
            <ChevronLeft size={19} />
          </button>
          <button
            aria-label="Next screenshot"
            onClick={() => move(1)}
            disabled={filtered.length < 2}
          >
            <ChevronRight size={19} />
          </button>
        </div>
      </div>
      {filtered.length > 1 && (
        <div className="thumbnails">
          {filtered.map((s, i) => (
            <button
              key={s.id}
              aria-label={`View ${s.title}`}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              <img src={screenshotUrl(s.id)} alt={s.title} loading="lazy" />
            </button>
          ))}
        </div>
      )}
      <p className="preview-disclaimer">
        Actual product screenshots · Sensitive details masked · Preview interface, not a live
        application
      </p>
      <Dialog open={large} onOpenChange={setLarge}>
        <DialogContent className="screenshot-dialog">
          <DialogTitle>{screen.group} — Product preview</DialogTitle>
          <DialogDescription>{screen.description}</DialogDescription>
          <img src={screenshotUrl(screen.id)} alt={screen.title} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
export function RoleSection({ full = false }: { full?: boolean }) {
  return (
    <section className="role-section section">
      <div className="role-copy">
        <SectionHeading
          label="BUILT FOR EVERY TEAM"
          title="Every role has its own workspace."
          description="Different responsibilities. Shared context. Operon’s vision is a focused workspace for every role, connected to the same business."
        />
        <div className="role-chips">
          {roles.map(([r]) => (
            <span key={r}>{r}</span>
          ))}
        </div>
        <Link to="/solutions" className="text-link">
          Find your workspace <ArrowRight size={17} />
        </Link>
      </div>
      <div className="role-visual">
        <div className="role-orbit" />
        <div className="role-center">
          <span className="brand-mark">
            <img src="/operon-icon-transparent.png" alt="" aria-hidden="true" />
          </span>
          <strong>
            One connected
            <br />
            platform
          </strong>
        </div>
        {[
          ["CEO", "top"],
          ["Project Manager", "left"],
          ["HR Manager", "right"],
          ["Accountant", "bottom-left"],
          ["Employee", "bottom-right"],
        ].map(([r, pos]) => (
          <div key={r} className={"orbit-card " + pos}>
            <CircleDot size={16} />
            {r}
          </div>
        ))}
      </div>
      {full && (
        <div className="role-detail-grid">
          {roles.map(([r, d]) => (
            <article key={r}>
              <Network size={21} />
              <h3>{r}</h3>
              <p>{d}</p>
              <span className="status small">
                <i />
                Workspace concept · In Development
              </span>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
export function DevelopmentStatus() {
  return (
    <section className="development section">
      <div>
        <span className="eyebrow">TRANSPARENT BY DESIGN</span>
        <h2>
          A vision in motion.
          <br />
          Built one step at a time.
        </h2>
        <p>
          Operon is actively under development. Explore the current interface and see where we’re
          heading.
        </p>
        <p className="fine-print">
          “Available in Preview” means a supplied interface can be explored here. It does not
          certify a working production feature.
        </p>
      </div>
      <div className="status-list">
        <div>
          <span className="status">
            <i />
            Available in Preview
          </span>
          <p>Workspace views, project boards and reports</p>
        </div>
        <div>
          <span className="status in-development">
            <i />
            In Development
          </span>
          <p>CRM, finance, HR, inventory and support workflows</p>
        </div>
        <div>
          <span className="status planned">
            <i />
            Planned
          </span>
          <p>Commercial availability and broader platform rollout</p>
        </div>
      </div>
    </section>
  );
}
export function FinalCTA() {
  return (
    <section className="final-cta">
      <span className="eyebrow">
        <Sparkles size={15} /> BETTER TOGETHER
      </span>
      <h2>
        One platform.
        <br />
        Countless possibilities.
      </h2>
      <p>Discover how Operon is bringing modern business operations together.</p>
      <div className="button-row">
        <Link to="/product-tour" className="button button-lime">
          Explore Operon <ArrowUpRight size={17} />
        </Link>
        <Link to="/contact" className="button button-outline-light">
          Contact Us <ArrowRight size={17} />
        </Link>
      </div>
      <div className="cta-grid" />
    </section>
  );
}
export function Principles() {
  return (
    <div className="principle-grid">
      {principles.map((p, i) => (
        <article key={p}>
          <span className="principle-number">0{i + 1}</span>
          <h3>{p}</h3>
          <p>
            {
              [
                "One product vision for projects, people, sales and operations.",
                "Purpose-built views centered on the work each team does.",
                "An executive interface designed to bring the bigger picture together.",
                "Structured boards, directories and calendars instead of scattered views.",
                "A shared platform concept across business departments.",
                "A modular approach designed to grow with the product.",
              ][i]
            }
          </p>
        </article>
      ))}
    </div>
  );
}
