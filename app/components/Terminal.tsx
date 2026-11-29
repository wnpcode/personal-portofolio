"use client";

import { useGSAP } from "@gsap/react";
import { Button, Input } from "@wnp_code/design-system";
import gsap from "gsap";
import { TextPlugin } from "gsap/TextPlugin";
import { type FormEvent, type KeyboardEvent, type ReactNode, useLayoutEffect, useRef, useState } from "react";
import { COMMANDS, type Command, parseCommand, stepHistory } from "./commands";
import { Block, CommandOutput } from "./sections";

gsap.registerPlugin(useGSAP, TextPlugin);

const THEME_KEY = "ds-theme";

type Entry = { id: number; input: string; command: Command | "unknown" };

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {}
}

export function Terminal({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [cleared, setCleared] = useState(false);
  const [value, setValue] = useState("");
  const history = useRef<string[]>([]);
  const cursor = useRef(0);
  const nextId = useRef(0);
  const bootLog = useRef<HTMLDivElement>(null);
  const output = useRef<HTMLDivElement>(null);

  // React mengembalikan atribut <html> ke nilai JSX saat remount di development.
  useLayoutEffect(() => {
    try {
      if (localStorage.getItem(THEME_KEY) === "light") document.documentElement.dataset.theme = "light";
    } catch {}
  }, []);

  // Sesi boot. `data-boot` dipasang skrip inline di layout bila animasi boleh jalan.
  useGSAP(
    () => {
      const root = document.documentElement;
      if (!root.dataset.boot) return;

      const markSeen = () => {
        delete root.dataset.boot;
        try {
          sessionStorage.setItem("boot-seen", "1");
        } catch {}
      };
      // JS terlambat: failsafe CSS (3 detik) sudah menampilkan konten, jadi jangan disembunyikan lagi.
      if (root.dataset.boot === "pending" && performance.now() > 3000) return markSeen();

      const timeline = gsap.timeline({
        onComplete: () => {
          markSeen();
          window.removeEventListener("keydown", skip);
          window.removeEventListener("pointerdown", skip);
        },
      });
      const skip = () => timeline.progress(1);

      const blocks = gsap.utils.toArray<HTMLElement>("[data-block]", bootLog.current);
      gsap.set(blocks, { autoAlpha: 0 });
      for (const block of blocks) {
        const command = block.querySelector("[data-cmd]")!;
        const text = command.textContent ?? "";
        timeline
          .set(block, { autoAlpha: 1 })
          .fromTo(command, { text: "" }, { text, duration: text.length * 0.035, ease: "none" })
          .fromTo(
            block.querySelector("[data-output]"),
            { autoAlpha: 0, y: 8 },
            { autoAlpha: 1, y: 0, duration: 0.25 },
          );
      }
      // Mematikan CSS penyembunyi dan failsafe-nya; GSAP yang memegang kendali sekarang.
      root.dataset.boot = "running";

      window.addEventListener("keydown", skip);
      window.addEventListener("pointerdown", skip);
      return () => {
        window.removeEventListener("keydown", skip);
        window.removeEventListener("pointerdown", skip);
      };
    },
    { scope: bootLog },
  );

  useGSAP(
    () => {
      const latest = output.current?.lastElementChild;
      if (!latest) return;
      latest.scrollIntoView({ block: "start" });
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(latest.querySelector("[data-output]"), { autoAlpha: 0, y: 8, duration: 0.25 });
    },
    { dependencies: [entries.length], scope: output },
  );

  function run(input: string) {
    const command = parseCommand(input);
    if (!command) return;
    history.current.push(input.trim());
    cursor.current = history.current.length;
    setValue("");

    if (command === "clear") {
      setCleared(true);
      setEntries([]);
      window.scrollTo({ top: 0 });
      return;
    }
    if (command === "theme") toggleTheme();
    const id = nextId.current++;
    setEntries((current) => [...current, { id, input: input.trim(), command }]);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    run(value);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    const delta = event.key === "ArrowUp" ? -1 : 1;
    cursor.current = stepHistory(history.current.length, cursor.current, delta);
    setValue(history.current[cursor.current] ?? "");
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-10 border-b border-border bg-background">
        <div className="mx-auto flex h-14 w-full max-w-3xl items-center justify-between gap-3 px-4">
          <p className="truncate text-sm text-muted-foreground">warto@portfolio: ~</p>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" className="hidden in-data-boot:inline-flex">
              skip
            </Button>
            <Button variant="outline" size="sm" onClick={toggleTheme} aria-label="Toggle light or dark theme">
              theme
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 space-y-12 px-4 py-8">
        <div ref={bootLog} hidden={cleared} className="space-y-12">
          {children}
        </div>
        <div ref={output} role="log" aria-label="Command output" className="space-y-12 empty:hidden">
          {entries.map((entry) => (
            <Block key={entry.id} command={entry.input}>
              <CommandOutput command={entry.command} input={entry.input} />
            </Block>
          ))}
        </div>
      </main>

      <footer className="sticky bottom-0 border-t border-border bg-background">
        <div className="mx-auto w-full max-w-3xl px-4 py-2">
          <nav aria-label="Commands" className="flex gap-1 overflow-x-auto py-1 [scrollbar-width:none]">
            {COMMANDS.map((command) => (
              <Button
                key={command}
                variant="ghost"
                size="sm"
                className="h-11 shrink-0 px-2 text-muted-foreground sm:h-8"
                onClick={() => run(command)}
              >
                {command}
              </Button>
            ))}
          </nav>
          <form onSubmit={onSubmit} className="flex items-center gap-2">
            <label htmlFor="prompt" className="shrink-0 text-sm text-primary">
              <span aria-hidden="true">~$</span>
              <span className="sr-only">Command</span>
            </label>
            <Input
              id="prompt"
              value={value}
              onChange={(event) => setValue(event.target.value)}
              onKeyDown={onKeyDown}
              placeholder="type help"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="go"
              className="min-w-0 flex-1 border-0 bg-transparent px-1 text-base shadow-none"
            />
          </form>
        </div>
      </footer>
    </div>
  );
}
