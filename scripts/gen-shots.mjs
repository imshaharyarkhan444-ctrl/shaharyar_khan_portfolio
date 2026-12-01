import fs from "node:fs";
import path from "node:path";

const root = "public/images/software";
const out = {};

for (const dir of fs.readdirSync(root, { withFileTypes: true })) {
  if (!dir.isDirectory()) continue;
  const files = fs
    .readdirSync(path.join(root, dir.name))
    .filter((f) => /\.(png|jpe?g|webp|avif)$/i.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  out[dir.name] = files.map((f) => ({
    src: `/images/software/${dir.name}/${f}`,
    label:
      f
        .replace(/\.[^.]+$/, "")
        .replace(/^\d+[-_. ]*/, "")
        .replace(/[-_]+/g, " ")
        .trim()
        .replace(/^./, (c) => c.toUpperCase()) || "Screenshot",
  }));
}

fs.writeFileSync("lib/shots.json", JSON.stringify(out, null, 2));
console.log(
  Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.length]))
);