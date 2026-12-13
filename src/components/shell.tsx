import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { CONTACT, JUMPS, LINKS, type PageSlug } from "@/data/resume";
import { exec, promptFor, QUICK_COMMANDS, suggest, type TermState } from "@/lib/terminal";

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
      <main id="content" className="page-in relative z-10 mx-auto max-w-5xl px-4 py-6 pb-16 sm:px-6 sm:py-8">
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
  const hash = useRouterState({ select: (state) => state.location.hash });

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-navy/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link to="/" className="truncate text-sm font-semibold text-ink">
            Zigh Rountree-Custer
          </Link>
          <nav aria-label="Sections" className="hidden items-center gap-1 lg:flex">
            {JUMPS.map((item) => (
              <Link
                key={item.hash}
                to="/"
                hash={item.hash}
                className={`nav-link inline-flex h-11 items-center px-2 font-mono text-sm ${path === "/" && hash === item.hash ? "text-signal" : "text-muted"}`}
                aria-current={path === "/" && hash === item.hash ? "page" : undefined}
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
      </header>
      {menu ? (
        <nav
          id="nav-drawer"
          aria-label="Pages"
          className="fixed inset-x-0 top-14 bottom-0 z-50 flex flex-col gap-1 overflow-auto bg-navy px-4 py-4 lg:hidden"
        >
          {JUMPS.map((item) => (
            <Link
              key={item.hash}
              to="/"
              hash={item.hash}
              className={`nav-link flex min-h-11 items-center rounded-xl px-3 font-mono text-lg ${path === "/" && hash === item.hash ? "text-signal" : "text-ink"}`}
              aria-current={path === "/" && hash === item.hash ? "page" : undefined}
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
        <h2 className="text-2xl font-semibold tracking-tight">Ten minutes is enough to see the fit.</h2>
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <a className="btn" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
          </a>
          <a className="btn btn-ghost" href={CONTACT.phoneHref}>
            {CONTACT.phone}
          </a>
          <a className="btn btn-ghost" href={CONTACT.resume} download>
            Download resume PDF
          </a>
        </div>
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
        <p className="max-w-2xl text-muted">Nashville and Middle Tennessee, or remote. Entry-level pentesting, SOC analyst, and apprentice web and app roles.</p>
      </div>
    </footer>
  );
}

function Command({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate();
  const input = useRef<HTMLInputElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const history = useRef<string[]>([]);
  const cursor = useRef(-1);
  const draft = useRef("");
  const state = useRef<TermState>({ cwd: [] });
  const [lines, setLines] = useState<{ text: string; kind: "cmd" | "out" | "err" }[]>([
    { text: "Professional shell. Type help.", kind: "out" },
  ]);
  const [hint, setHint] = useState("");

  useEffect(() => {
    input.current?.focus();
  }, []);

  useEffect(() => {
    const node = scroller.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [lines]);

  const push = (items: { text: string; kind: "cmd" | "out" | "err" }[]) => {
    setLines((current) => [...current, ...items].slice(-200));
  };

  const run = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    const typedAt = promptFor(state.current.cwd);
    history.current = [...history.current, text].slice(-50);
    cursor.current = history.current.length;
    draft.current = "";
    setHint("");
    const result = exec(state.current, text, history.current);
    state.current = result.state;
    if (result.clear) {
      setLines([]);
      return;
    }
    push([
      { text: `${typedAt} ${text}`, kind: "cmd" },
      ...result.output.map((line) => ({
        text: line,
        kind: /^(cd|cat|ls|tree|find|grep|open): /.test(line) || line.includes("command not found") ? ("err" as const) : ("out" as const),
      })),
    ]);
    if (result.open) {
      void navigate({ to: result.open });
      onClose();
    }
  };

  const recall = (next: number) => {
    const items = history.current;
    if (!items.length || !input.current) return;
    if (cursor.current === items.length) draft.current = input.current.value;
    const clamped = Math.max(0, Math.min(items.length, next));
    cursor.current = clamped;
    input.current.value = clamped === items.length ? draft.current : items[clamped];
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-4" role="dialog" aria-label="Command terminal">
      <form
        className="card mx-auto max-w-3xl p-3 sm:p-4"
        onSubmit={(event) => {
          event.preventDefault();
          const value = input.current?.value ?? "";
          if (input.current) input.current.value = "";
          run(value);
        }}
      >
        <div className="mb-2 flex items-center justify-between gap-3">
          <p className="font-mono text-xs text-signal">{promptFor(state.current.cwd)}</p>
          <button type="button" className="inline-flex min-h-11 items-center px-2 font-mono text-sm text-ink" onClick={onClose}>
            Close
          </button>
        </div>
        <div ref={scroller} className="max-h-[46vh] space-y-1 overflow-auto font-mono text-sm" aria-live="polite">
          {lines.map((line, index) => (
            <p key={`${index}-${line.text.slice(0, 24)}`} className={line.kind === "cmd" ? "text-signal" : line.kind === "err" ? "text-crimson-text" : "whitespace-pre-wrap break-words text-ink"}>
              {line.text}
            </p>
          ))}
        </div>
        {hint ? <p className="mt-2 font-mono text-xs text-signal">{hint}</p> : null}
        <label className="mt-2 flex items-center gap-2 font-mono text-sm text-signal">
          <span aria-hidden="true">$</span>
          <input
            ref={input}
            className="min-h-11 w-full bg-transparent text-ink outline-none"
            aria-label="Command"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            onChange={() => setHint("")}
            onKeyDown={(event) => {
              if (event.key === "Tab") {
                event.preventDefault();
                const value = input.current?.value ?? "";
                const next = suggest(state.current.cwd, value);
                if (input.current) input.current.value = next.next;
                setHint(next.options.length > 1 ? next.options.join("  ") : "");
              }
              if (event.key === "ArrowUp") {
                event.preventDefault();
                recall(cursor.current - 1);
              }
              if (event.key === "ArrowDown") {
                event.preventDefault();
                recall(cursor.current + 1);
              }
            }}
          />
        </label>
        <div className="mt-3 flex flex-wrap gap-2" aria-label="Quick commands">
          {QUICK_COMMANDS.map((command) => (
            <button
              key={command}
              type="button"
              className="chip"
              onClick={() => {
                if (input.current) input.current.value = "";
                run(command);
                input.current?.focus();
              }}
            >
              {command}
            </button>
          ))}
        </div>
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
