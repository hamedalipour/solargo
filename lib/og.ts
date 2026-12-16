import { readFile } from "node:fs/promises";
import path from "node:path";

export function fa(text: string): string {
  return text.replace(/ /g, "\u00A0");
}

export async function loadVazirmatn() {
  const dir = path.join(process.cwd(), "assets", "fonts");
  const [regular, bold] = await Promise.all([
    readFile(path.join(dir, "Vazirmatn-Regular.ttf")),
    readFile(path.join(dir, "Vazirmatn-Bold.ttf")),
  ]);
  return { regular, bold };
}
