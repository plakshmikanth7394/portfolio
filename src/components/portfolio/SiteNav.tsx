import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { navItems, profile } from "@/content/portfolio";
import { cn } from "@/lib/utils";

export function SiteNav() {
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    // Count each section once per page view, only after it stays active for a moment,
    // so sections skimmed past during a smooth scroll to another link don't count.
    const seen = new Set<string>();
    let viewTimer: ReturnType<typeof setTimeout> | undefined;
    const markActive = (id: string) => {
      setActive(id);
      clearTimeout(viewTimer);
      if (seen.has(id)) return;
      viewTimer = setTimeout(() => {
        seen.add(id);
        window.__lovableEvents?.track?.("project.section_viewed", { section: id });
      }, 1200);
    };
    const atBottom = () =>
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      // The last section can't reach the viewport middle, so mark it once the page bottoms out.
      const last = sections.at(-1);
      if (atBottom() && last) markActive(last.id);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        if (atBottom()) return;
        for (const e of entries) if (e.isIntersecting) markActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
      clearTimeout(viewTimer);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 1280 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav
        aria-label="Primary"
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-full px-3 py-2 transition-all duration-500 sm:px-4",
          scrolled || open ? "glass-strong" : "border border-transparent",
        )}
      >
        <a
          href="#home"
          className="group flex items-center gap-3 rounded-full pr-2"
          onClick={() => {
            setOpen(false);
            window.__lovableEvents?.track?.("project.nav_clicked", { target: "home", placement: "logo" });
          }}
        >
          <span className="grid size-9 place-items-center rounded-full border border-gold/40 bg-navy font-display text-xs font-bold text-gold shadow-[var(--shadow-gold)] transition-transform duration-500 group-hover:rotate-[360deg]">
            PL
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-wide text-foreground sm:block">
            {profile.lastName.charAt(0) + profile.lastName.slice(1).toLowerCase()}
          </span>
        </a>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() =>
                  window.__lovableEvents?.track?.("project.nav_clicked", { target: item.id, placement: "desktop_nav" })
                }
                aria-current={active === item.id ? "true" : undefined}
                className={cn(
                  "relative rounded-full px-3 py-2 text-[0.82rem] font-medium transition-colors duration-300",
                  active === item.id ? "text-gold" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-3 -bottom-0.5 h-px origin-center bg-[image:var(--gradient-gold)] transition-transform duration-500",
                    active === item.id ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </a>
            </li>
          ))}
        </ul>

        <button
          ref={toggleRef}
          type="button"
          className="grid size-10 place-items-center rounded-full border border-glass-border text-foreground transition-colors hover:border-gold/50 hover:text-gold xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="mx-auto mt-2 max-w-6xl rounded-3xl glass-strong p-3 animate-in fade-in slide-in-from-top-2 duration-300 xl:hidden"
      >
        <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => {
                  setOpen(false);
                  window.__lovableEvents?.track?.("project.nav_clicked", { target: item.id, placement: "mobile_nav" });
                }}
                aria-current={active === item.id ? "true" : undefined}
                className={cn(
                  "block rounded-2xl px-4 py-3 text-sm font-medium transition-colors",
                  active === item.id
                    ? "bg-gold/10 text-gold"
                    : "text-silver hover:bg-muted hover:text-foreground",
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
