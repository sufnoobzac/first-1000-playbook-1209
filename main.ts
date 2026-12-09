import fs from "node:fs";
import path from "node:path";

const ENTRY_FILENAME = "entry.txt";
const DEFAULT_OUTPUT_DIR = "/output";

const ENTRY_TEXT = `Day 1: Search Google Maps for "real estate photographer" within 30 miles. The agent lists 30 studios and drafts a 4-line pitch plus one free MLS-style caption set from a photo on each portfolio.

Days 2-4: Email or Instagram DM. Send 60 pitches, 8 replies; 3 stall; 5 pay half deposit ($140) on Stripe. The agent delivers each order in under 24 hours: MLS remarks capped at 1,024 characters, captions for 25 photos, 2 agent blurbs, and a Fair Housing word check.

Days 5-7: Of 5 depositors, 1 ghosts (refund $140); 4 pay balance ($140) and get the ZIP. Four paid jobs done.

Math: 4 x $280 = $1,120, minus $35 Stripe (8 charges at 2.9% + $0.30 on $140). Net $1,085 by day 7. Half before draft, half before ZIP.

Start cost: $0 (Gmail, Stripe, Cursor agent).

Who pays: Part-time MLS photographers who shoot 3 to 8 listings a week.

First action today: list 30 studios in your city and send 5 pitches.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;
const entryPath = path.join(outputDir, ENTRY_FILENAME);

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(entryPath, ENTRY_TEXT, { encoding: "utf8" });