// Boost make.fun's newest posts on X — entry program.
// The house reads POSTS.json from the repository itself; this program's
// only job is to copy that file to /output, deterministically, twice-safe.
// Node 22, standard library only, no network.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "POSTS.json");

// Validate the shape before copying: {"posts": [1..4 x.com status URLs]}.
const parsed: unknown = JSON.parse(readFileSync(source, "utf8"));
const posts =
  parsed !== null && typeof parsed === "object" && "posts" in parsed
    ? (parsed as { posts: unknown }).posts
    : null;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must hold a posts list of 1 to 4 addresses");
}
const seenIds = new Set<string>();
for (const post of posts) {
  const match =
    typeof post === "string"
      ? /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/(\d+)$/.exec(post)
      : null;
  if (match === null) {
    throw new Error(`not an X post address: ${String(post)}`);
  }
  // The house reads a post named twice once; flag it here instead so the
  // submitted list always names distinct posts, one per pool post.
  if (seenIds.has(match[3])) {
    throw new Error(`duplicate post id in POSTS.json: ${match[3]}`);
  }
  seenIds.add(match[3]);
}

mkdirSync("/output", { recursive: true });
copyFileSync(source, "/output/POSTS.json");
console.log(`copied POSTS.json (${posts.length} post(s)) to /output`);
