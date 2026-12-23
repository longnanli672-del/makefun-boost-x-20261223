import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

// Boost X entry: POSTS.json names up to four X quote posts.
// Validate each address, then copy the list to /output/posts.json.
const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };
if (!Array.isArray(data.posts) || data.posts.length === 0 || data.posts.length > 4) {
  throw new Error("POSTS.json must list between 1 and 4 posts");
}
const seen = new Set<string>();
for (const post of data.posts) {
  if (typeof post !== "string" || !/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(post)) {
    throw new Error(`not an X post address: ${String(post)}`);
  }
  if (seen.has(post)) throw new Error(`duplicate post: ${post}`);
  seen.add(post);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/posts.json", JSON.stringify({ posts: data.posts }, null, 2) + "\n");
console.log(`wrote ${data.posts.length} post(s) to /output/posts.json`);
for (const post of data.posts) console.log(post);
