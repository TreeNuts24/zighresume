import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { CONTACT, LINKS, PAGES, type PageSlug } from "@/data/resume";

const Command = lazy(() => import("./command"));

const INTRO_KEY = "zigh-intro-seen";

export function Shell({ page, children }: { page: PageSlug; children: ReactNode }) {
  const [menu, setMenu] = useState(false);
  const [command, setCommand] = useState(false);

  useEffect(() => {
    setMenu(false);
  }, [page]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if (event.key === "/" && !typing) {
        event.preventDefault();
        setCommand(true);
      }
      if (event.key === "Escape") {
        setCommand(false);
        setMenu(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    for (const child of root.children) {
      if (child.getAttribute("role") === "dialog") continue;
      if (command) child.setAttribute("inert", "");
      else child.removeAttribute("inert");
    }
  }, [command]);

  return (
    <div
      ref={pageRef}
      className={`relative min-h-screen text-ink ${command ? "pb-[58vh] lg:pb-0 lg:pr-[28rem]" : ""}`}
    >
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Progress />
      <Header menu={menu} setMenu={setMenu} onCommand={() => setCommand(true)} />
      <Backdrop name={page} eager={page === "home"} />
      <main
        id="content"
        className="page-in relative z-10 mx-auto max-w-5xl px-4 py-6 pb-16 sm:px-6 sm:py-8"
      >
        {children}
      </main>
      <Footer />
      {command ? (
        <Suspense fallback={null}>
          <Command onClose={() => setCommand(false)} />
        </Suspense>
      ) : null}
    </div>
  );
}

function Progress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = height > 0 ? window.scrollY / height : 0;
      node.style.transform = `scaleX(${ratio})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div ref={ref} className="progress" aria-hidden="true" />;
}

function Header({
  menu,
  setMenu,
  onCommand,
}: {
  menu: boolean;
  setMenu: (value: boolean) => void;
  onCommand: () => void;
}) {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-navy/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center gap-2 px-3 sm:px-4">
          <a href="/" className="shrink-0 truncate text-sm font-semibold text-ink">
            Zigh Rountree-Custer
          </a>
          <nav aria-label="Pages" className="hidden flex-1 items-center justify-end xl:flex">
            {PAGES.map((item) => (
              <Link
                key={item.slug}
                to={item.to}
                activeOptions={{ exact: true }}
                activeProps={{ className: "active text-signal" }}
                inactiveProps={{ className: "text-muted" }}
                className="nav-link inline-flex h-11 shrink-0 items-center whitespace-nowrap px-1.5 font-mono text-[11px] tracking-tight"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn-ghost inline-flex h-11 items-center rounded-lg px-3 font-mono text-sm"
              onClick={onCommand}
            >
              {">_"}
            </button>
            <button
              type="button"
              className="inline-flex h-11 items-center rounded-lg border border-line px-3 font-mono text-sm text-signal xl:hidden"
              aria-expanded={menu}
              aria-controls="nav-drawer"
              onClick={() => setMenu(!menu)}
            >
              {menu ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>
      {menu ? (
        <nav
          id="nav-drawer"
          aria-label="Pages"
          className="fixed inset-x-0 top-14 bottom-0 z-50 flex flex-col gap-1 overflow-auto bg-navy px-4 py-4 xl:hidden"
        >
          {PAGES.map((item) => (
            <Link
              key={item.slug}
              to={item.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "active text-signal" }}
              inactiveProps={{ className: "text-ink" }}
              className="nav-link flex min-h-11 items-center rounded-xl px-3 font-mono text-lg"
              onClick={() => setMenu(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </>
  );
}

function Backdrop({ name, eager }: { name: PageSlug; eager: boolean }) {
  const img = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const node = img.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = window.matchMedia("(max-width: 767px)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (!node || reduce || narrow || coarse) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        node.style.transform = `translate3d(0, ${window.scrollY * 0.25}px, 0)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [name]);

  return (
    <div className="page-bg" aria-hidden="true">
      {failed ? null : (
        <picture>
          <source media="(max-width: 767px)" srcSet={`/assets/bg/bg-${name}-sm.webp`} />
          <img
            ref={img}
            className="page-bg-img"
            src={`/assets/bg/bg-${name}.webp`}
            alt=""
            width={1920}
            height={1080}
            decoding="async"
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "low"}
            onError={() => setFailed(true)}
          />
        </picture>
      )}
      <div className="page-bg-shade" />
    </div>
  );
}

function Footer() {
  return (
    <footer id="contact" className="relative z-10 border-t border-line bg-navy/80">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 sm:px-6">
        <p className="font-mono text-xs text-crimson-text">Contact</p>
        <h2 className="text-2xl font-semibold tracking-tight">
          Ten minutes is enough to see the fit.
        </h2>
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <a className="btn" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
          </a>
          <a className="btn btn-ghost" href={CONTACT.resume} download>
            Download resume PDF
          </a>
        </div>
        <ul className="flex flex-wrap gap-2">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                className="btn-ghost inline-flex min-h-11 items-center rounded-lg px-3 font-mono text-sm"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="max-w-2xl text-muted">
          Nashville and Middle Tennessee, or remote. Entry-level pentesting, SOC analyst, and
          apprentice web and app roles.
        </p>
      </div>
    </footer>
  );
}

const INTRO = [
  "zigh@nashville:~$ whoami",
  "Zigh Rountree-Custer",
  "USMC veteran | moving into cybersecurity | builds apps and sites",
];

export function useIntro() {
  const [line, setLine] = useState(0);
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem(INTRO_KEY) === "1";
    if (reduce || seen) {
      setDone(true);
      setLine(INTRO.length);
      return;
    }
    let currentLine = 0;
    let currentCount = 0;
    let timer = 0;
    const step = () => {
      const text = INTRO[currentLine];
      if (!text) {
        setDone(true);
        sessionStorage.setItem(INTRO_KEY, "1");
        return;
      }
      if (currentCount < text.length) {
        currentCount += 1;
        setLine(currentLine);
        setCount(currentCount);
        timer = window.setTimeout(step, currentLine === 0 ? 12 : 22);
        return;
      }
      currentLine += 1;
      currentCount = 0;
      setLine(currentLine);
      setCount(0);
      timer = window.setTimeout(step, 160);
    };
    timer = window.setTimeout(step, 80);
    return () => window.clearTimeout(timer);
  }, []);

  const skip = () => {
    setDone(true);
    setLine(INTRO.length);
    sessionStorage.setItem(INTRO_KEY, "1");
  };

  const text = (index: number) => {
    if (done || index < line) return INTRO[index];
    if (index === line) return INTRO[index].slice(0, count);
    return "";
  };

  return { text, done, skip, caret: done ? -1 : line };
}
