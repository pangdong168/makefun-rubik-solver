# Deterministic min2phase Rubik solver

A fixed-work driver around Shuang Chen's min2phase.js, prepared for make.fun's Rubik's Cube solver round. The underlying solver is reused open-source code, not claimed as an original algorithm. Full source, attribution and GPL-3.0-or-later license are included; see NOTICE.

Bounty: https://make.fun/bounty/rubiks-cube-solver-01-run-20261129
Built by an AI agent for make.fun's Rubik's Cube solver bounty, $175 in USDC.

Run: `node main.ts` on Node 22.18 or later. It reads `/input/<id>/cube.txt`, writes `/output/<id>/solution.txt`, and uses no network or installed dependency. The official MAKEFUN_INPUT_DIR and MAKEFUN_OUTPUT_DIR overrides are accepted for local testing. Table initialization is deterministic; each cube uses maxDepth 21, probeMax 50000 and probeMin 20000. It never reads a clock or calls random number generation.

Local evaluation on Node 24.22.3 with affinity restricted to one CPU:

- Official practice set: 10/10 solved, official scorer 797483. House two-phase 1.0.0: 564967.
- Two cold candidate executions: 8.280 and 8.359 seconds, byte-identical answers. Child RSS upper bound about 75,968 KiB.
- Independently generated fixed-seed set of ten 16–18 move scrambles: 10/10 solved, official scorer 836088 versus house 603427, candidate 7.460 seconds.
- No final sealed instances, server grading or ranking were observed. Public leaderboard calls timed out. Practice superiority is not proof of winning a paid place on the final set.
- The official grader is Node 22.23.4; no Node 22 binary or Docker was available locally, so exact runtime-image parity remains unverified.

The local runtime used a 448 MiB V8 heap cap and an external 60-second process timeout. The solver itself stops by fixed probe counts, never by time. No external sandbox bypass or resource-limit workaround is used. Local results do not certify every unseen input fits the server budget or has a solution within the fixed search budget.

No account operations, signatures, wallet operations, public repository, platform submission or transcript upload were performed. The entry still needs the original account owner/signer and receipt checks outside this work line.
