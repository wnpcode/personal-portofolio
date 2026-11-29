export const SECTION_COMMANDS = [
  "whoami",
  "experience",
  "projects",
  "skills",
  "education",
  "contact",
] as const;

export const COMMANDS = ["help", ...SECTION_COMMANDS, "theme", "clear"] as const;

export type Command = (typeof COMMANDS)[number];

/** `null` = input kosong, `"unknown"` = bukan command. */
export function parseCommand(input: string): Command | "unknown" | null {
  const name = input.trim().toLowerCase().replace(/^ls\s+/, "");
  if (!name) return null;
  return COMMANDS.find((command) => command === name) ?? "unknown";
}

/** Posisi `length` berarti baris kosong setelah entri riwayat terbaru. */
export function stepHistory(length: number, cursor: number, delta: -1 | 1) {
  return Math.min(Math.max(cursor + delta, 0), length);
}
