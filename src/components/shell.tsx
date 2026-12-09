import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { LINKS, PAGES, type PageSlug } from "@/data/resume";

const INTRO_KEY = "zigh-intro-seen";

export function Shell({
  page,
  children,
}: {
  page: PageSlug;
  children: ReactNode;
}) {
  const [menu, setMenu] = useState(false);
  const [command, setCommand] = useState(false);

  useEffect(() => {
    setMenu(false);
  }, [page]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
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

  return (
    <div className="relative min-h-screen text-ink">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Progress />
      <Header menu={menu} setMenu={setMenu} onCommand={() => setCommand(true)} />
      <Backdrop name={page} eager={page === "home"} />
      <main id="content" className="page-in relative z-10 mx-auto max-w-5xl px-4 py-8 pb-16 sm:px-6 sm:py-12">
        {children}
      </main>
      <Footer />
      {command ? <Command onClose={() => setCommand(false)} /> : null}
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
  const path = useRouterState({ select: (state) => state.location.pathname });

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-navy/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link to="/" className="truncate text-sm font-semibold text-ink">
          Zigh Rountree-Custer
        </Link>
        <nav aria-label="Pages" className="hidden items-center gap-1 lg:flex">
          {PAGES.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`nav-link inline-flex h-11 items-center px-2 font-mono text-sm ${isCurrent(path, item.to) ? "text-signal" : "text-muted"}`}
              aria-current={isCurrent(path, item.to) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" className="btn-ghost inline-flex h-11 items-center rounded-lg px-3 font-mono text-sm" onClick={onCommand}>
            {">_"}
          </button>
          <button
            type="button"
            className="inline-flex h-11 items-center rounded-lg border border-line px-3 font-mono text-sm text-signal lg:hidden"
            aria-expanded={menu}
            aria-controls="nav-drawer"
            onClick={() => setMenu(!menu)}
          >
            {menu ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {menu ? (
        <nav id="nav-drawer" aria-label="Pages" className="fixed inset-0 top-14 z-40 flex flex-col gap-1 overflow-auto bg-navy px-4 py-4 lg:hidden">
          {PAGES.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`nav-link flex min-h-11 items-center rounded-xl px-3 font-mono text-lg ${isCurrent(path, item.to) ? "text-signal" : "text-ink"}`}
              aria-current={isCurrent(path, item.to) ? "page" : undefined}
              onClick={() => setMenu(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

function isCurrent(path: string, to: string) {
  if (to === "/") return path === "/";
  return path === to;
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
    <footer className="relative z-10 border-t border-line bg-navy/80">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 sm:px-6">
        <ul className="flex flex-wrap gap-2">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a className="btn-ghost inline-flex min-h-11 items-center rounded-lg px-3 font-mono text-sm" href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-sm text-signal">Nashville, TN | open to remote</p>
          <button
            type="button"
            className="inline-flex min-h-11 items-center font-mono text-sm text-signal"
            onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
          >
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}

function Command({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate();
  const input = useRef<HTMLInputElement>(null);
  const [lines, setLines] = useState<string[]>(["Type help. Pages also work from the menu."]);

  useEffect(() => {
    input.current?.focus();
  }, []);

  const run = (raw: string) => {
    const text = raw.trim();
    const [cmd, ...rest] = text.toLowerCase().split(/\s+/);
    const arg = rest.join(" ");
    const echo = `$ ${text || ""}`;
    if (!cmd) return;
    if (cmd === "clear") {
      setLines([]);
      return;
    }
    if (cmd === "help") {
      setLines((current) => [...current, echo, "help, whoami, ls, open <page>, certs, labs, links, clear"]);
      return;
    }
    if (cmd === "whoami") {
      setLines((current) => [
        ...current,
        echo,
        "Zigh Rountree-Custer. USMC veteran | moving into cybersecurity | builds apps and sites.",
      ]);
      return;
    }
    if (cmd === "ls") {
      setLines((current) => [...current, echo, PAGES.map((item) => item.slug).join("  ")]);
      return;
    }
    if (cmd === "certs") {
      setLines((current) => [
        ...current,
        echo,
        "NCSA Oct 2026. FSNA Sep 2026. TryHackMe Pre Security Sep 2026. More on /certifications.",
      ]);
      return;
    }
    if (cmd === "labs") {
      setLines((current) => [...current, echo, "NCSA hands-on labs, Sep 2026, complete. Open /labs."]);
      return;
    }
    if (cmd === "links") {
      setLines((current) => [...current, echo, ...LINKS.map((link) => `${link.label}: ${link.href}`)]);
      return;
    }
    if (cmd === "open") {
      const match = PAGES.find((item) => item.slug === arg || item.label.toLowerCase() === arg);
      if (!match) {
        setLines((current) => [...current, echo, "I don't know that page. Try ls."]);
        return;
      }
      setLines((current) => [...current, echo, `Opening ${match.label}.`]);
      void navigate({ to: match.to });
      onClose();
      return;
    }
    setLines((current) => [...current, echo, "Unknown command. Type help."]);
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-4" role="dialog" aria-label="Command terminal">
      <form
        className="card mx-auto max-w-2xl p-3"
        onSubmit={(event) => {
          event.preventDefault();
          const value = input.current?.value ?? "";
          if (input.current) input.current.value = "";
          run(value);
        }}
      >
        <div className="mb-2 flex items-center justify-between">
          <p className="font-mono text-xs text-signal">command</p>
          <button type="button" className="font-mono text-xs text-muted" onClick={onClose}>
            Close
          </button>
        </div>
        <div className="max-h-40 space-y-1 overflow-auto font-mono text-sm text-muted">
          {lines.map((line, index) => (
            <p key={`${index}-${line}`}>{line}</p>
          ))}
        </div>
        <label className="mt-2 flex items-center gap-2 font-mono text-sm text-signal">
          <span>$</span>
          <input ref={input} className="min-h-11 w-full bg-transparent text-ink outline-none" aria-label="Command" autoComplete="off" />
        </label>
      </form>
    </div>
  );
}

const INTRO = ["zigh@nashville:~$ whoami", "Zigh Rountree-Custer", "USMC veteran | moving into cybersecurity | builds apps and sites"];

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
