# makefun-x-reposts-02 entry

[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/gtumbal51/makefun-x-reposts-02-entry/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/gtumbal51/makefun-x-reposts-02-entry/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

An entry for the make.fun bounty "Get the most reposts and likes on make.fun's newest X posts": posts of our own on X, all from one public account (@Seps7669), each one a quote of, or a direct reply to, a different one of make.fun's newest posts on x.com/makefunai, with make.fun (or @makefunai) and our play code in each post's own words. The score is 2 points for each repost and each quote and 1 point for each like all the posts draw by the deadline, and the top 50 share $500.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win. Its account on X is @makefunai (https://x.com/makefunai).

## How the entry works

`POSTS.json` at the repository root lists the addresses of our posts on X (up to 15). `main.ts` is a standard-library-only Node 22 program that copies `POSTS.json` into `$MAKEFUN_OUTPUT_DIR` so the house can read it. That is all the program does — the posts themselves are the entry, and the house reads their reposts, quotes and likes from X.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/POSTS.json
```

## The pool

The pool is make.fun's own posts on x.com/makefunai, from https://x.com/makefunai/status/2125053632605196760 on: its new posts, its quotes and the posts it adds under its own posts (a thread). Its plain reposts and its replies to other accounts are not in it. A post make.fun makes while the bounty runs joins the pool the moment it is made.

Each of our posts is tied to a different pool post, in one of two ways:

- a quote: on make.fun's post itself, X's Repost button, then Quote, our own words above it;
- a reply: X's Reply on make.fun's post itself, directly under it.

One post of ours per make.fun post. Every post carries make.fun (or @makefunai) and our play code in its own words, and stays up and public until the results are out.

## Files

- `POSTS.json` — the addresses of our posts on X
- `main.ts` — the entrypoint (stdlib-only copier)
- `.makefun/owner.json` — the claim file naming the entry wallet

## License

MIT — see `LICENSE`.
