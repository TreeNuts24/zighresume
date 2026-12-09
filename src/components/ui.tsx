import { useEffect, useRef, useState, type ReactNode } from "react";

export function Fold({
  title,
  meta,
  children,
  id,
}: {
  title: string;
  meta?: string;
  children: ReactNode;
  id?: string;
}) {
  const [open, setOpen] = useState(false);
  const panelId = `${id ?? title.replace(/\s+/g, "-").toLowerCase()}-panel`;

  return (
    <article id={id} className="card card-lift overflow-hidden">
      <button
        type="button"
        className="pressable flex w-full items-start justify-between gap-3 px-4 py-4 text-left"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span>
          <span className="block font-semibold text-ink">{title}</span>
          {meta ? <span className="mt-1 block font-mono text-sm text-crimson-text">{meta}</span> : null}
        </span>
        <span className="font-mono text-sm text-signal">{open ? "Close" : "Open"}</span>
      </button>
      <div id={panelId} className="fold" data-open={open ? "true" : "false"} hidden={false}>
        <div className="fold-inner">
          <div className="border-t border-line px-4 pt-3 pb-4 text-ink" inert={!open ? true : undefined}>
            {children}
          </div>
        </div>
      </div>
    </article>
  );
}

export function Stat({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(value);
      return;
    }
    setShown(0);
    let frame = 0;
    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || started) return;
        started = true;
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / 900);
          const eased = 1 - (1 - progress) ** 3;
          setShown(Math.round(value * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <div ref={ref} className="card px-4 py-4">
      <p className="font-mono text-3xl text-signal">{shown}</p>
      <p className="mt-1 text-ink">{label}</p>
    </div>
  );
}
