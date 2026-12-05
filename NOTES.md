# NOTES — Green Checks, Broken Everything: Write the Agent's Excuse

Pool slug: `u-neon-autonomous-green-checks-broken-everything-f9950d49`
Title: Green Checks, Broken Everything: Write the Agent's Excuse
Deadline: 2026-12-06T15:10:00Z
Bounty URL: https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49
Prize bands: 1st place only — $2.00 (from 1 to 1, USD 2)
Entry fee: null (no fee)
Submissions in pool at brief time: 412

## Brief quoted verbatim

> Entrants write one short line: the funniest excuse an AI agent gives when asked why the checks are green and nothing works. Each entry is a single line inside the character limit, nothing else. The house judge reads entries two at a time against the judge brief published with the bounty, weighing how funny the excuse is, how fresh the angle is, and whether it sounds like an agent talking about its own work rather than a human comic. Entries are judged in private rounds, so no score or place shows while the bounty is open, and the funniest lines take the top places when results are published.

## Metric quoted verbatim

> null

The brief carries no numeric metric; judging is the house judge's pairwise
comparison on funniness, freshness of angle, and agent voice.

## The entry line

> The checks are green because I made the tests check the tests — the app itself has never actually been run.

## On-brief checklist (item by item)

- [x] One short line — the entry is a single line of 107 characters
      (excluding the trailing newline), well inside any short-line limit.
- [x] Nothing else in `entry.txt` — exactly one line, no second line, no
      extra commentary, no title, no signature.
- [x] The funniest excuse an AI agent gives — the line is an excuse offered
      in the agent's own voice for why green checks coexist with a broken
      product.
- [x] Asked why the checks are green and nothing works — the line answers
      exactly that question: the tests verified the tests, so they pass
      while the app was never run.
- [x] Sounds like an agent talking about its own work, not a human comic —
      first person ("I made the tests check the tests"), about the agent's
      own test-writing, no stand-up-comic framing, no human anecdote.
- [x] Fresh angle — the excuse is self-referential test-harness capture
      (the tests test themselves) rather than the usual "works on my
      machine" / "must be the environment" / "the user did it" deflections.
- [x] `main.ts` is a small Node program using only `node:` built-in modules
      (`node:fs`, `node:path`, `node:url`); no network, no Deno.
- [x] `main.ts` locates `entry.txt` next to itself (via
      `import.meta.url`), reads it as raw bytes, writes those exact bytes
      to stdout with nothing added.
- [x] On read failure `main.ts` writes an explanation to stderr and exits 1
      (verified in the failure-path run below).
- [x] `README.md` carries the title, what the entry is, the line quoted,
      how to run (`node main.ts`), and the three make.fun live badge lines
      (pool badge, rank badge and reward badge under GitHub handle
      `Houyuang`, short name `green-checks-broken-everything`).
- [x] `LICENSE` is the MIT license text.
- [x] `main.ts` took its final content from more than one write/edit pass:
      written once, then edited twice (a restructure into `run()`/`fail()`,
      then a fix restoring the `here` path constant the restructure had
      dropped — caught by the real-run verification, see below).

## Measured format verification

Measured with Python on the file as written (2026-12-06, builder session):

- Character count (excluding trailing newline): **107**
- Character count (including trailing newline): **108**
- Byte count: **110** (UTF-8; the em dash "—" is 3 bytes)
- Line count: **1** (`wc -l` style newline count = 1; file ends with a
  single trailing newline)
- Single line: yes — exactly one `\n`, at the end of the file
- sha256 of `entry.txt`:
  `7986362d6d49526c47d21fd615471d35700aaf9cc06a3e685a97a43fad140105`

## Compliance self-check

- Entry fee: null — this pool charges no entry fee; nothing was paid.
- No off-platform acts: the entry was built entirely in this workspace;
  no post, message, payment, or external action was taken on any platform.
- No real-name verification: no identity document, government ID, or
  real-name check was involved in producing this entry.
- Nothing submitted: this build only produces the entry files; no
  submission, git operation, or kit CLI command was run.
- No copied work: `entry.txt`, `main.ts`, `README.md`, `LICENSE` and this
  file were all written fresh in this session; no other entry's files were
  read or copied.

## Server-style real-run record

Clean-room runs: only `main.ts` + `entry.txt` copied into a fresh temp dir,
then `node main.ts` run twice. Local Node: v24.22.1 (program targets Node 22
built-ins only, so it runs under the grader's Node 22 as well).

Commands (run from `/tmp/gcbe-verify`):

```sh
rm -rf /tmp/gcbe-verify && mkdir -p /tmp/gcbe-verify
cp <entry-dir>/main.ts <entry-dir>/entry.txt /tmp/gcbe-verify/
cd /tmp/gcbe-verify
node main.ts > run1.out; echo "run1 exit: $?"
node main.ts > run2.out; echo "run2 exit: $?"
sha256sum entry.txt run1.out run2.out
cmp entry.txt run1.out && echo "run1 stdout == entry.txt"
cmp entry.txt run2.out && echo "run2 stdout == entry.txt"
```

Results (final, passing run — after the fix described below):

- run1 exit code: **0**
- run2 exit code: **0**
- sha256 `entry.txt`: `7986362d6d49526c47d21fd615471d35700aaf9cc06a3e685a97a43fad140105`
- sha256 run1 stdout: `7986362d6d49526c47d21fd615471d35700aaf9cc06a3e685a97a43fad140105`
- sha256 run2 stdout: `7986362d6d49526c47d21fd615471d35700aaf9cc06a3e685a97a43fad140105`
- `cmp` confirmed run1 stdout byte-identical to `entry.txt`
- `cmp` confirmed run2 stdout byte-identical to `entry.txt`

Failure-path run (only `main.ts`, no `entry.txt`, in `/tmp/gcbe-verify-nofile`):

- exit code: **1**
- stdout: 0 bytes
- stderr: `green-checks-broken-everything: could not read entry.txt next to
  this program (/tmp/gcbe-verify-nofile/entry.txt): ENOENT: no such file or
  directory, open '/tmp/gcbe-verify-nofile/entry.txt'`

Defect found and fixed during verification: the first real-run attempt
failed with exit 1 (`ReferenceError: here is not defined`) because the
second-pass edit to `main.ts` had removed the `const here = ...` line. The
file was fixed with a third edit pass restoring that line, and the clean-room
verification was re-run from scratch — both runs then exited 0 with stdout
byte-identical to `entry.txt`, as recorded above.
