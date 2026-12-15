import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { exec, promptFor, QUICK_COMMANDS, suggest, type TermState } from "@/lib/terminal";

// Loaded on demand (React.lazy in shell.tsx) so the terminal stays out of the initial bundle.
const SHELL_KEY = "zigh-shell-v1";

type ShellLine = { text: string; kind: "cmd" | "out" | "err" };

function readShellSession(): { history: string[]; cwd: string[]; lines: ShellLine[] } | null {
  try {
    const raw = sessionStorage.getItem(SHELL_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { history?: string[]; cwd?: string[]; lines?: ShellLine[] };
    if (
      !Array.isArray(parsed.history) ||
      !Array.isArray(parsed.cwd) ||
      !Array.isArray(parsed.lines)
    )
      return null;
    return { history: parsed.history, cwd: parsed.cwd, lines: parsed.lines };
  } catch {
    return null;
  }
}

export default function Command({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate();
  const input = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const saved = readShellSession();
  const history = useRef<string[]>(saved?.history ?? []);
  const cursor = useRef(saved?.history.length ?? -1);
  const draft = useRef("");
  const state = useRef<TermState>({ cwd: saved?.cwd ?? [] });
  const linesRef = useRef<ShellLine[]>(
    saved?.lines?.length ? saved.lines : [{ text: "Professional shell. Type help.", kind: "out" }],
  );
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
      const focusable = [...root.querySelectorAll<HTMLElement>("button, input, a[href]")].filter(
        (node) => !node.hasAttribute("disabled"),
      );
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
    sessionStorage.setItem(
      SHELL_KEY,
      JSON.stringify({ history: history.current, cwd: state.current.cwd, lines: nextLines }),
    );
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
            kind:
              /^(cd|cat|ls|tree|find|grep|open|whoami|skills): /.test(line) ||
              line.includes("command not found")
                ? ("err" as const)
                : ("out" as const),
          })),
        ].slice(-200);
    linesRef.current = next;
    persist(next);
    setLines(next);
    if (result.open) {
      const hashAt = result.open.indexOf("#");
      if (result.open.endsWith(".pdf")) window.location.assign(result.open);
      else if (hashAt >= 0)
        void navigate({
          to: result.open.slice(0, hashAt) || "/",
          hash: result.open.slice(hashAt + 1),
        });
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
          <button
            type="button"
            className="inline-flex min-h-11 items-center px-2 font-mono text-sm text-ink"
            onClick={onClose}
          >
            Close
          </button>
        </div>
        <div
          ref={scroller}
          className="min-h-24 flex-1 space-y-1 overflow-auto font-mono text-sm"
          aria-live="polite"
        >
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
