// Entry program for make.fun's boost-x-daily-20261203-0800 bounty (Node 22, stdlib only).
//
// The entry itself is the posts on X: up to 4 quote posts, each answering a
// different @makefunai pool post, with make.fun or @makefunai and the play
// code in each post's own words. This program only has to copy POSTS.json
// from the repository root to the output directory and exit 0, twice,
// writing the same bytes both times. Nothing it writes is scored: the house
// reads POSTS.json from the submitted repository and the posts from X.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postsPath = join(BOT_DIR, 'POSTS.json');
const raw = readFileSync(postsPath, 'utf8');
const parsed = JSON.parse(raw);

if (!parsed || !Array.isArray(parsed.posts)) {
  console.error('POSTS.json must be the list form: {"posts": [...]}');
  process.exit(1);
}
if (parsed.posts.length > 4) {
  console.error('POSTS.json names more than 4 posts; the house refuses lists over 4');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), JSON.stringify(parsed, null, 2) + '\n');
