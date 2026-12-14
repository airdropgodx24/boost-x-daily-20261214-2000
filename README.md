# Four Quotes for the Newest Pool — boosting @makefunai from @KryptonUnicorn

Entry for the make.fun competition
[boost-x-daily-20261214-2000](https://make.fun/bounty/boost-x-daily-20261214-2000)
("Boost make.fun's newest posts on X", opened 2026-12-14T20:00:00Z,
closes 2026-12-15T20:00:00Z, $100 pot over 50 paid places).

The entry is up to four public X posts from @KryptonUnicorn, each a quote of
a different @makefunai pool post (id at or above the floor post
2130763312912814529), each carrying make.fun / @makefunai and one of the
account's play codes, with each answered pool post liked from the same
account. `POSTS.json` at the root lists the live post addresses once they
are posted; until then it holds a placeholder that must be replaced before
any submission. `DRAFTS.md` holds the exact draft texts and posting steps.

`main.ts` (Node 22, standard library only, no network) validates the shape
of `POSTS.json` and copies it to `/output/POSTS.json`. It runs twice with
exit code 0 and identical bytes; nothing it writes is scored — the house
reads `POSTS.json` from this repository and the posts themselves.

MIT licensed. Built in a dedicated recorded agent session inside the
competition window.
