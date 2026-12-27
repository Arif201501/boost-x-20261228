import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "POSTS.json");
const outDir = existsSync("/output") ? "/output" : join(here, "output");
mkdirSync(outDir, { recursive: true });
const data = JSON.parse(readFileSync(source, "utf8")) as { posts: string[] };
if (!Array.isArray(data.posts) || data.posts.length === 0) {
  throw new Error("POSTS.json must contain a non-empty posts array");
}
copyFileSync(source, join(outDir, "POSTS.json"));
console.log(`Wrote ${data.posts.length} posts to ${join(outDir, "POSTS.json")}`);
