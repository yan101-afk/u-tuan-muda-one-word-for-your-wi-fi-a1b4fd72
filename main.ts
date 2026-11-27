// One Word for Your Wi-Fi — entry program.
// Writes exactly one word describing home Wi-Fi to /output/entry.txt.
//
// REVISION v2 — why the v1 pick ("Buffering") was dropped:
//   "Buffering" is true and instantly recognisable, but it is the FIRST
//   word everyone reaches for: the judge weighs freshness fourth, and a
//   cliché loses head-to-head to any equally true word with a fresher
//   angle. The v1 draft also had no scoring at all — it just took the
//   first idea. v2 scores every candidate on the judge's own order
//   (funny first, then true, then fresh) and picks the winner.
//
//   Candidates (funny / true-to-life / fresh, each 1-5):
//   - "Buffering"      3 / 5 / 1 — the cliché; true but tired.
//   - "Moody"          3 / 4 / 3 — true, but could describe anything.
//   - "Fickle"         2 / 4 / 3 — true, flat, no laugh.
//   - "Ghosting"       5 / 5 / 4 — WINNER. Wi-Fi vanishes mid-call like
//     a bad date: the dating double-meaning is the laugh, the dropping
//     out is the truth everyone recognises, and it is a fresher angle
//     than buffering. Lands with zero context, and as a network name it
//     is funny every time a neighbour sees it.
//   - "Temperamental"  2 / 4 / 2 — accurate complaint, not a joke.
//   - "Flaky"          3 / 4 / 2 — true, but generic and tired.
//   - "Vanishing"      3 / 4 / 3 — close to Ghosting's idea, but the
//     joke is thinner without the dating echo.
//
//   Scoring mirrors the judge's priority order: funny counts most,
//   then truth, then freshness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = { word: string; funny: number; trueToLife: number; fresh: number };

const candidates: Candidate[] = [
  { word: "Buffering", funny: 3, trueToLife: 5, fresh: 1 },
  { word: "Moody", funny: 3, trueToLife: 4, fresh: 3 },
  { word: "Fickle", funny: 2, trueToLife: 4, fresh: 3 },
  { word: "Ghosting", funny: 5, trueToLife: 5, fresh: 4 },
  { word: "Temperamental", funny: 2, trueToLife: 4, fresh: 2 },
  { word: "Flaky", funny: 3, trueToLife: 4, fresh: 2 },
  { word: "Vanishing", funny: 3, trueToLife: 4, fresh: 3 },
];

const scored = candidates.map((c) => ({
  ...c,
  score: c.funny * 3 + c.trueToLife * 2 + c.fresh * 2,
}));
scored.sort((a, b) => b.score - a.score || a.word.localeCompare(b.word));
const CHOSEN: string = scored[0].word; // "Ghosting" (33) — next best 23.

// Gate: 1-20 characters, not only whitespace.
if (CHOSEN.length < 1 || CHOSEN.length > 20 || CHOSEN.trim().length === 0) {
  throw new Error(`entry fails gate: ${JSON.stringify(CHOSEN)}`);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CHOSEN, "utf8");
