import { Link, useRouterState } from "@tanstack/react-router";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const items = [
  { label: "Home", hash: "home" },
  { label: "About", hash: "about" },
  { label: "Focus", hash: "focus" },
  { label: "Projects", hash: "projects" },
  { label: "Toolset", hash: "skills" },
  { label: "Education", hash: "education" },
  { label: "Contact", hash: "contact" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const onHome = pathname === "/";

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    const isDark = saved ? saved === "dark" : false;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
    if (!saved && prefersDark) {
      // Keep light as default editorial theme unless toggled
    }
  }, []);

  const toggleTheme = () => {
    setDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("theme", next ? "dark" : "light");
      return next;
    });
  };

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!onHome) return;
    const sections = items
      .map((i) => document.getElementById(i.hash))
      .filter((e): e is HTMLElement => Boolean(e));
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -52% 0px", threshold: [0, 0.2, 0.6] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [onHome]);

  const href = (hash: string) => (onHome ? `#${hash}` : `/#${hash}`);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "border-border bg-background/95 shadow-xs backdrop-blur-md"
          : "border-border/50 bg-background/80 backdrop-blur-sm",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:px-10">
        <Link to="/" className="group flex items-baseline gap-2.5">
          <span className="font-display text-base font-semibold tracking-tight text-navy">
            DP<span className="text-copper">.</span>
          </span>
          <span className="hidden font-mono text-[0.66rem] font-medium tracking-[0.16em] text-copper uppercase sm:inline">
            VLSI / RTL
          </span>
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {items.map((i) => {
            const isActive = onHome && active === i.hash;
            return (
              <li key={i.hash}>
                <a
                  href={href(i.hash)}
                  className={cn(
                    "relative py-1.5 font-mono text-[0.76rem] tracking-[0.09em] uppercase transition-colors",
                    isActive
                      ? "font-semibold text-navy"
                      : "font-medium text-navy/70 hover:text-navy",
                  )}
                >
                  {i.label}
                  <span
                    className={cn(
                      "absolute -bottom-0.5 left-0 h-[2px] bg-copper transition-all duration-300",
                      isActive ? "w-full" : "w-0",
                    )}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            title={dark ? "Light mode" : "Dark mode"}
            className="flex h-9 w-9 items-center justify-center border border-border bg-card text-navy transition-colors hover:border-copper hover:text-copper"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <a
            href="mailto:dishanpanchigar@gmail.com"
            className="hidden items-center border border-navy/35 bg-card px-4 py-1.5 font-mono text-[0.72rem] font-medium tracking-[0.1em] text-navy uppercase transition-colors hover:border-navy hover:bg-navy hover:text-primary-foreground sm:inline-flex"
          >
            Get in touch
          </a>
          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 border border-border bg-card lg:hidden"
          >
            <span
              className={cn(
                "h-px w-4 bg-navy transition-transform duration-200",
                open && "translate-y-[3.5px] rotate-45",
              )}
            />
            <span
              className={cn(
                "h-px w-4 bg-navy transition-transform duration-200",
                open && "-translate-y-[3.5px] -rotate-45",
              )}
            />
          </button>
        </div>
      </nav>

      {/* Scroll progress indicator */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-copper transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {open && (
        <div className="border-t border-border bg-background/98 backdrop-blur-md lg:hidden">
          <ul className="mx-auto max-w-[1400px] px-5 py-3">
            {items.map((i) => (
              <li key={i.hash} className="border-b border-border/60 last:border-0">
                <a
                  href={href(i.hash)}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block py-3 font-mono text-xs tracking-[0.12em] uppercase transition-colors",
                    onHome && active === i.hash ? "font-semibold text-copper" : "text-navy",
                  )}
                >
                  {i.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
