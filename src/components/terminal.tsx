"use client";

import { useRouter } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";

/* Interactive terminal for the hero. Types a short intro, then visitors can run commands:
   help, whoami, services, work, open <n>, clients, email, cd <page>, time, clear.
   Tab completes, Up/Down walks history. Click anywhere in the window to type.
   Content comes in as props so the page stays the source of truth. */

type Line = { kind: "cmd" | "out" | "hint" | "err"; text: ReactNode };
type Project = { slug: string; title: string; url?: string };

const COMMANDS = ["help", "whoami", "services", "work", "open", "clients", "email", "cd", "time", "clear"];
const PAGES: Record<string, string> = { home: "/", work: "/work", projects: "/work", services: "/#services", about: "/about", contact: "/contact" };

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function Terminal({ services, projects, clients, email }: { services: string[]; projects: Project[]; clients: string[]; email: string }) {
  const router = useRouter();
  const [lines, setLines] = useState<Line[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState<string | null>(null); // intro command being typed
  const [ready, setReady] = useState(false);
  const history = useRef<string[]>([]);
  const hIndex = useRef(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const push = (...l: Line[]) => setLines((prev) => [...prev, ...l]);

  const run = (raw: string): Line[] => {
    const [cmd = "", ...args] = raw.trim().split(/\s+/);
    const arg = args.join(" ").toLowerCase();
    switch (cmd.toLowerCase()) {
      case "":
        return [];
      case "help":
        return [
          { kind: "out", text: "whoami        who we are" },
          { kind: "out", text: "services      what we build" },
          { kind: "out", text: "work          recent projects (open <n> to view one)" },
          { kind: "out", text: "clients       who we've worked with" },
          { kind: "out", text: "email         how to reach us" },
          { kind: "out", text: "cd <page>     go to work, services, about or contact" },
          { kind: "out", text: "time · clear" },
        ];
      case "whoami":
      case "about":
        return [{ kind: "out", text: "syncjs — software studio, colombo. we design, build and look after web apps, stores and automation." }];
      case "services":
      case "ls":
        return services.map((s, i) => ({ kind: "out", text: `${String(i + 1).padStart(2, "0")}  ${s}` }));
      case "work":
      case "projects":
        return [
          ...projects.map((p, i) => ({ kind: "out" as const, text: `[${i + 1}] ${p.title}` })),
          { kind: "hint", text: "type open <n> to view a project" },
        ];
      case "open": {
        const n = Number.parseInt(arg, 10);
        const p = projects[n - 1];
        if (!p) return [{ kind: "err", text: `open: choose 1 to ${projects.length}` }];
        router.push(`/work/${p.slug}`);
        return [{ kind: "out", text: `opening ${p.title}…` }];
      }
      case "clients":
        return [{ kind: "out", text: clients.join(" · ") }];
      case "email":
      case "contact":
        return [
          {
            kind: "out",
            text: (
              <a href={`mailto:${email}`} className="underline decoration-on-brand/30 underline-offset-4 hover:decoration-on-brand">
                {email}
              </a>
            ),
          },
          { kind: "hint", text: "or cd contact to send a brief" },
        ];
      case "cd": {
        const target = PAGES[arg.replace(/^\/|\/$/g, "")];
        if (!target) return [{ kind: "err", text: `cd: no such page: ${arg || "(empty)"}. try ${Object.keys(PAGES).join(", ")}` }];
        router.push(target);
        return [{ kind: "out", text: `→ ${target}` }];
      }
      case "time":
        return [{ kind: "out", text: `${new Intl.DateTimeFormat("en-GB", { timeStyle: "short", timeZone: "Asia/Colombo" }).format(new Date())} in colombo` }];
      case "sudo":
        return [{ kind: "err", text: "nice try. book a call instead: cd contact" }];
      default:
        return [{ kind: "err", text: `command not found: ${cmd}. type help` }];
    }
  };

  // Intro: type two commands, show their output, then hand over to the visitor.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const fast = reduced();
      for (const c of ["whoami", "services"]) {
        if (!fast) {
          for (let i = 1; i <= c.length; i++) {
            if (cancelled) return;
            setTyping(c.slice(0, i));
            await sleep(70);
          }
          await sleep(250);
        }
        if (cancelled) return;
        setTyping(null);
        push({ kind: "cmd", text: c }, ...run(c));
        if (!fast) await sleep(450);
      }
      if (cancelled) return;
      push({ kind: "hint", text: "type help, or try cd contact ↓" });
      setReady(true);
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the newest line in view inside the window (not the page).
  useEffect(() => {
    const b = bodyRef.current;
    if (b) b.scrollTop = b.scrollHeight;
  }, [lines, typing]);

  const submit = () => {
    const value = input.trim();
    setInput("");
    hIndex.current = -1;
    if (value) history.current.unshift(value);
    if (value.toLowerCase() === "clear") return setLines([]);
    push({ kind: "cmd", text: value }, ...run(value));
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") return submit();
    if (e.key === "Tab") {
      e.preventDefault();
      const [first = "", ...rest] = input.split(" ");
      if (rest.length && first === "cd") {
        const m = Object.keys(PAGES).find((p) => p.startsWith(rest.join(" ")));
        if (m) setInput(`cd ${m}`);
      } else {
        const m = COMMANDS.find((c) => c.startsWith(first));
        if (m) setInput(m + (m === "cd" || m === "open" ? " " : ""));
      }
    }
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      const h = history.current;
      const next = e.key === "ArrowUp" ? Math.min(hIndex.current + 1, h.length - 1) : Math.max(hIndex.current - 1, -1);
      hIndex.current = next;
      setInput(next >= 0 ? (h[next] ?? "") : "");
    }
  };

  const prompt = <span className="mr-2 text-signal select-none">❯</span>;

  return (
    <div
      onClick={() => inputRef.current?.focus({ preventScroll: true })}
      className="overflow-hidden rounded-[20px] bg-ink font-mono text-[13px] leading-6 text-on-brand-muted shadow-[0_40px_80px_-40px_rgba(13,46,50,0.55)] ring-1 ring-black/5 md:text-[14px]"
    >
      <div className="flex h-11 items-center gap-2 border-b border-canvas/10 px-4">
        <span aria-hidden="true" className="size-3 rounded-full bg-[#ff5f57]" />
        <span aria-hidden="true" className="size-3 rounded-full bg-[#febc2e]" />
        <span aria-hidden="true" className="size-3 rounded-full bg-[#28c840]" />
        <span className="mx-auto pr-12 text-[12px] text-on-brand-muted/70">~/syncjs — zsh</span>
      </div>

      <div ref={bodyRef} className="h-[320px] overflow-y-auto overscroll-contain px-5 py-4 [scrollbar-width:thin] md:h-[380px]" data-lenis-prevent>
        <div role="log" aria-live="polite" aria-label="Terminal output">
          {lines.map((l, i) => (
            <div key={i} className={l.kind === "cmd" ? "mt-2 text-canvas first:mt-0" : l.kind === "err" ? "text-[#ffb4b4]" : l.kind === "hint" ? "text-action-on-brand/80 italic" : "pl-4 whitespace-pre-wrap"}>
              {l.kind === "cmd" && prompt}
              {l.text}
            </div>
          ))}
        </div>

        {typing !== null && (
          <div className="mt-2 text-canvas">
            {prompt}
            {typing}
            <span aria-hidden="true" className="ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[3px] animate-pulse bg-canvas/80" />
          </div>
        )}

        {ready && (
          <div className="mt-2 flex items-center text-canvas">
            {prompt}
            <label htmlFor="term-input" className="sr-only">
              Terminal command
            </label>
            <input
              id="term-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKey}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              placeholder="help"
              className="min-w-0 flex-1 bg-transparent text-canvas caret-signal outline-none placeholder:text-on-brand-muted/40"
            />
          </div>
        )}
      </div>
    </div>
  );
}
