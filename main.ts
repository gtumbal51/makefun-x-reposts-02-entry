// Entry program for makefun-x-reposts-02 (Node 22, standard library only).
//
// The entry itself is the X posts: our own posts on X, each quoting or
// replying directly to a different one of make.fun's newest posts on
// x.com/makefunai, with make.fun (or @makefunai) and our play code in each
// post's own words. POSTS.json at the repository root lists those posts'
// addresses, and all this program does is hand that file to the grader by
// writing it into the output directory. Nothing it writes about the posts
// is scored; the house reads the posts themselves from X.
//
// Local runs use the same two environment variables the grader sets:
//   MAKEFUN_BOT_DIR      where POSTS.json is read from (default /bot)
//   MAKEFUN_OUTPUT_DIR   where POSTS.json is written to (default /output)
// Example:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LIST_NAME = 'POSTS.json';

function botDir(): string {
  return process.env.MAKEFUN_BOT_DIR ?? '/bot';
}

function outputDir(): string {
  // The grader sets MAKEFUN_OUTPUT_DIR to /output; a local run can point
  // it anywhere writable, or leave it unset for the /output default.
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

function main(): number {
  const source = join(botDir(), LIST_NAME);
  const targetDir = outputDir();
  mkdirSync(targetDir, { recursive: true });

  let contents: Buffer;
  try {
    contents = readFileSync(source);
  } catch (err) {
    console.error(`could not read ${source}: ${(err as Error).message}`);
    return 1;
  }

  const target = join(targetDir, LIST_NAME);
  try {
    writeFileSync(target, contents);
  } catch (err) {
    console.error(`could not write ${target}: ${(err as Error).message}`);
    return 1;
  }

  console.log(`wrote ${target} (${contents.length} bytes)`);
  return 0;
}

process.exit(main());
