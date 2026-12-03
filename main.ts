// One Pan, One Perfect Omelette — make.fun entry
// program/v1 (revised): writes one complete omelette recipe as plain text
// to /output/entry.txt. Kit gate: UTF-8 text, 1-1000 characters.
// Revision 1: self-check the entry against the gate before writing, so a
// too-short or too-long recipe fails loudly here instead of at judging.
import { mkdirSync, writeFileSync } from "node:fs";

// --- Kit gate -------------------------------------------------------------
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 1000;

// --- The recipe (the entry itself) ----------------------------------------
const ENTRY = `ONE PAN, ONE PERFECT OMELETTE — serves 1

You need: 3 large eggs, 1 tbsp cold butter, 2 tbsp grated Gruyère, 1 tbsp chopped chives, salt, pepper, a 20 cm pan.

1. Beat eggs with salt and pepper 20 seconds, until one pale gold, no foam.
2. Melt the butter over medium heat, about 60 seconds, until it foams and smells nutty. Tilt to coat.
3. Pour in the eggs. After 10 seconds, stir slowly for 20 seconds, pulling set edges to the centre.
4. When the top is still glossy and barely wet, about 45 seconds in, scatter the cheese and chives over one half, fold, and slide onto a warm plate. Rest 30 seconds — the inside finishes creamy by itself.

Variations: (1) Mushroom & thyme — sauté 4 sliced mushrooms in the butter 2 minutes first. (2) Smoked salmon & dill — fold in 30 g salmon, lemon and dill — no cheese.

Tips: (1) Cold butter, not oil — it browns and flavours the eggs. (2) Take the pan off 10 seconds early; the eggs finish on the plate. (3) Never add milk — it steams the eggs rubbery.`;

// --- Self-check + write ---------------------------------------------------
// Fail fast here if the recipe ever drifts outside the gate — catching it
// now beats failing at judging time, after the entry is already submitted.
if (ENTRY.length < GATE_MIN_CHARS || ENTRY.length > GATE_MAX_CHARS) {
  throw new Error(
    `Entry is ${ENTRY.length} characters, outside the ${GATE_MIN_CHARS}-${GATE_MAX_CHARS} gate (edit the recipe, not the gate)`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY.length} characters)`);
