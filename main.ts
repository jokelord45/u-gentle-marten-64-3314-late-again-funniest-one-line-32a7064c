// Late Again: Funniest One-Line Excuse — writes exactly one funny line to /output/entry.txt.
// Node 22 stdlib only. No deps, no network, no secrets.
//
// Revision pass (draft 2): draft 1 ("my car refused to start until I
// apologised to it...") was fine, but it is still a vehicle excuse —
// one step from the traffic/car premises the judge brief says the field
// will overuse. This draft swaps the premise entirely: a smart lock that
// demands proof of residence. It keeps the straight face ("Sorry I'm
// late — ..."), stays something a person would actually say to a boss,
// and the punch is a self-own — "it had a point" — which lands on a cold
// read with no setup and no follow-up needed. Shorter, fresher, and the
// joke is in the last four words. 91 characters (93 bytes), under the 160 cap.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Sorry I'm late — my smart lock asked me to prove I live here, and honestly, it had a point.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
