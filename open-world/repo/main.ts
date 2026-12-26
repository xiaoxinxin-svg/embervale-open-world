// Builds the submission bundle into ./output (game/, screenshots/, dossier.json).
// Node 22+, standard library only. Deterministic: two runs produce identical bytes.
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));
const out: string = process.env.OUTPUT_DIR ?? join(root, "output");

function sha256(path: string): string {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}
function copyInto(src: string, destDir: string): { path: string; bytes: number; sha256: string } {
  mkdirSync(destDir, { recursive: true });
  const name: string = src.split("/").pop() as string;
  const dest: string = join(destDir, name);
  copyFileSync(src, dest);
  const data = readFileSync(dest);
  return { path: dest.slice(out.length + 1), bytes: data.length, sha256: sha256(dest) };
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const files: { path: string; bytes: number; sha256: string }[] = [];
files.push(copyInto(join(root, "game", "index.html"), join(out, "game")));

const shotsDir: string = join(root, "screenshots");
const shots: string[] = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((f: string) => /\.(png|jpe?g)$/i.test(f)).sort()
  : [];
for (const shot of shots) files.push(copyInto(join(shotsDir, shot), join(out, "screenshots")));

files.sort((a, b) => (a.path < b.path ? -1 : 1));
const dossier = {
  title: "Embervale — A Tiny Open World",
  slug: "embervale",
  entry: "game/index.html",
  screenshots: shots.map((s: string) => "screenshots/" + s),
  files,
};
writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log("Wrote " + files.length + " files + dossier.json to " + out);
