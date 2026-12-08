// One Packet, One Genius Upgrade
// Writes one vivid sentence to /output/entry.txt: the single best
// real-world upgrade that turns a packet of instant noodles into a
// restaurant-grade bowl.
//
// The upgrade is one scene, one pot: toast the dry noodle block in the
// empty pot before any water touches it. Ninety seconds of dry heat
// browns the strands, so the finished bowl smells of popcorn and the
// noodles come out nutty, golden and twice as chewy — dry heat making
// the wet noodle better is the reversal the line lands on. The timing
// is the engine: too short and nothing changes, too long and it burns.
// No egg, no cheese, no chili oil, no butter bloom: a trick a chef
// recognises and a food writer can taste, all from the packet itself.
//
// The line is a fixed string, so the entry is deterministic by
// construction — the program writes the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Toast the dry block in the empty pot for 90 seconds until it smells of popcorn, then boil it in the same pot — the noodles come out nutty, golden, twice as chewy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`line must be 1-180 characters, got ${LINE.length}`);
}
if (LINE.split(/[.!?]/).filter((s) => s.trim().length > 0).length !== 1) {
  throw new Error("line must be exactly one sentence");
}
// The timing is the engine of the upgrade: without "90 seconds" the
// trick has no edge — too short and nothing changes, too long and the
// block burns. Guard it so a future edit cannot drop the number.
if (!/\d/.test(LINE) || LINE.includes("\n")) {
  throw new Error("line must stay a single line carrying its timing");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
