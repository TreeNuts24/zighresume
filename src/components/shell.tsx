import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { CONTACT, LINKS, PAGES, type PageSlug } from "@/data/resume";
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
    <div ref={pageRef} className={`relative min-h-screen text-ink ${command ? "pb-[58vh] lg:pb-0 lg:pr-[28rem]" : ""}`}>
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
            <button type="button" className="btn-ghost inline-flex h-11 items-center rounded-lg px-3 font-mono text-sm" onClick={onCommand}>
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
        <h2 className="text-2xl font-semibold tracking-tight">Ten minutes is enough to see the fit.</h2>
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

const SHELL_KEY = "zigh-shell-v1";

type ShellLine = { text: string; kind: "cmd" | "out" | "err" };

function readShellSession(): { history: string[]; cwd: string[]; lines: ShellLine[] } | null {
  try {
    const raw = sessionStorage.getItem(SHELL_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { history?: string[]; cwd?: string[]; lines?: ShellLine[] };
    if (!Array.isArray(parsed.history) || !Array.isArray(parsed.cwd) || !Array.isArray(parsed.lines)) return null;
    return { history: parsed.history, cwd: parsed.cwd, lines: parsed.lines };
  } catch {
    return null;
  }
}

function Command({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate();
  const input = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const saved = readShellSession();
  const history = useRef<string[]>(saved?.history ?? []);
  const cursor = useRef(saved?.history.length ?? -1);
  const draft = useRef("");
  const state = useRef<TermState>({ cwd: saved?.cwd ?? [] });
  const linesRef = useRef<ShellLine[]>(saved?.lines?.length ? saved.lines : [{ text: "Professional shell. Type help.", kind: "out" }]);
  const [lines, setLines] = useState<ShellLine[]>(linesRef.current);
  const [hint, setHint] = useState("");

  useEffect(() => {
    input.current?.focus();
  }, []);

  useEffect(() => {
    const node = scroller.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [lines]);

  useEffect(() => {
    const root = dialog.current;
    if (!root) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = [...root.querySelectorAll<HTMLElement>("button, input, a[href]")].filter((node) => !node.hasAttribute("disabled"));
      if (focusable.length < 2) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (active === input.current && !event.shiftKey) return;
      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };
    root.addEventListener("keydown", onKey);
    return () => root.removeEventListener("keydown", onKey);
  }, [onClose]);

  const persist = (nextLines: ShellLine[]) => {
    sessionStorage.setItem(SHELL_KEY, JSON.stringify({ history: history.current, cwd: state.current.cwd, lines: nextLines }));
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
    const next = result.clear
      ? []
      : [
          ...linesRef.current,
          { text: `${typedAt} ${text}`, kind: "cmd" as const },
          ...result.output.map((line) => ({
            text: line,
            kind: /^(cd|cat|ls|tree|find|grep|open|whoami|skills): /.test(line) || line.includes("command not found") ? ("err" as const) : ("out" as const),
          })),
        ].slice(-200);
    linesRef.current = next;
    persist(next);
    setLines(next);
    if (result.open) {
      const hashAt = result.open.indexOf("#");
      if (result.open.endsWith(".pdf")) window.location.assign(result.open);
      else if (hashAt >= 0) void navigate({ to: result.open.slice(0, hashAt) || "/", hash: result.open.slice(hashAt + 1) });
      else void navigate({ to: result.open });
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
    <div
      ref={dialog}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-navy p-3 shadow-2xl sm:p-4 lg:inset-y-0 lg:left-auto lg:right-0 lg:w-[28rem] lg:border-l lg:border-t-0"
      role="dialog"
      aria-modal="true"
      aria-label="Professional shell"
    >
      <form
        className="card mx-auto flex max-h-[54vh] flex-col p-3 sm:p-4 lg:h-full lg:max-h-none"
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
        <div ref={scroller} className="min-h-24 flex-1 space-y-1 overflow-auto font-mono text-sm" aria-live="polite">
          {lines.map((line, index) => (
            <p
              key={`${index}-${line.kind}`}
              className={
                line.kind === "cmd"
                  ? "min-h-5 whitespace-pre-wrap break-words text-signal"
                  : line.kind === "err"
                    ? "min-h-5 whitespace-pre-wrap break-words text-crimson-text"
                    : "min-h-5 whitespace-pre-wrap break-words text-ink"
              }
            >
              {line.text === "" ? "\u00a0" : line.text}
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
              if (event.key === "Tab" && !event.shiftKey) {
                const value = input.current?.value ?? "";
                const next = suggest(state.current.cwd, value);
                const canComplete = next.next !== value;
                if (canComplete || next.options.length > 1) {
                  event.preventDefault();
                  if (canComplete && input.current) input.current.value = next.next;
                  setHint(next.options.length > 1 ? next.options.join("  ") : "");
                  return;
                }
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
