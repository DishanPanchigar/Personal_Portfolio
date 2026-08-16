import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const items = [
  { label: "Home", hash: "home" },
  { label: "About", hash: "about" },
  { label: "Technical Focus", hash: "focus" },
  { label: "Projects", hash: "projects" },
  { label: "Skills", hash: "skills" },
  { label: "Education", hash: "education" },
  { label: "Contact", hash: "contact" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const onHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.2, 0.6] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [onHome]);

  const href = (hash: string) => (onHome ? `#${hash}` : `/#${hash}`);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:px-10">
        <Link to="/" className="group flex items-baseline gap-2.5">
          <span className="hidden font-mono text-[0.62rem] tracking-[0.18em] text-copper uppercase sm:inline">
            VLSI / RTL
          </span>
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {items.map((i) => (
            <li key={i.hash}>
              <a
                href={href(i.hash)}
                className={cn(
                  "relative py-1 font-mono text-[0.7rem] tracking-[0.1em] uppercase transition-colors",
                  onHome && active === i.hash
                    ? "text-navy"
                    : "text-muted-foreground hover:text-navy",
                )}
              >
                {i.label}
                <span
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-px bg-copper transition-all duration-300",
                    onHome && active === i.hash ? "w-full" : "w-0",
                  )}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="mailto:dishanpanchigar@gmail.com"
            className="hidden items-center border border-navy/25 px-3.5 py-1.5 font-mono text-[0.68rem] tracking-[0.1em] text-navy uppercase transition-colors hover:bg-navy hover:text-primary-foreground sm:inline-flex"
          >
            Get in touch
          </a>
          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 border border-border lg:hidden"
          >
            <span
              className={cn(
                "h-px w-4 bg-navy transition-transform",
                open && "translate-y-[3.5px] rotate-45",
              )}
            />
            <span
              className={cn(
                "h-px w-4 bg-navy transition-transform",
                open && "-translate-y-[3.5px] -rotate-45",
              )}
            />
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border bg-background/95 backdrop-blur-md lg:hidden">
          <ul className="mx-auto max-w-[1400px] px-5 py-3">
            {items.map((i) => (
              <li key={i.hash} className="border-b border-border/60 last:border-0">
                <a
                  href={href(i.hash)}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-mono text-xs tracking-[0.12em] text-navy uppercase"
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
