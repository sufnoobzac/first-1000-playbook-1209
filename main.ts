import fs from "node:fs";
import path from "node:path";

const ENTRY_FILENAME = "entry.txt";
const DEFAULT_OUTPUT_DIR = "/output";

const ENTRY_TEXT = `Day 1: Search Google Maps for "real estate photographer" within 30 miles. The agent lists 30 studios and drafts a 4-line pitch plus one free MLS-style caption set from a photo on each portfolio.

Days 2-4: Email or Instagram DM the pitch. Send 60, expect 8 replies and 3 half deposits ($140) on Stripe. The agent delivers each order in under 24 hours: MLS remarks capped at 1,024 characters, captions for 25 photos, two agent-facing blurbs, and a Fair Housing word check.

Days 5-7: You proofread, send files, collect balance ($140). One prospect ghosts; close 4 paid jobs.

Math: 4 x $280 = $1,120, minus $33 Stripe. Net $1,087 lands by day 7. Half paid before draft, half before ZIP.

Start cost: $0 (Gmail, Stripe, Cursor agent).

Who pays: Part-time MLS photographers who shoot 3 to 8 listings a week.

First action today: list 30 studios in your city and send 5 pitches.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;
const entryPath = path.join(outputDir, ENTRY_FILENAME);

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(entryPath, ENTRY_TEXT, { encoding: "utf8" });