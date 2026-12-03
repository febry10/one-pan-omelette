// One Pan, One Perfect Omelette — make.fun entry
// program/v1: writes one complete omelette recipe as plain text
// to /output/entry.txt (gate: UTF-8 text, 1-1000 characters).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `ONE PAN, ONE PERFECT OMELETTE — serves 1

You need: 3 large eggs, 1 tbsp cold butter, 2 tbsp grated Gruyère, 1 tbsp chopped chives, salt, pepper, a 20 cm pan.

1. Beat eggs with salt and pepper 20 seconds, until one pale gold, no foam.
2. Melt the butter over medium heat, about 60 seconds, until it foams and smells nutty. Tilt to coat.
3. Pour in the eggs. After 10 seconds, stir slowly for 20 seconds, pulling set edges to the centre.
4. When the top is still glossy and barely wet, about 45 seconds in, scatter the cheese and chives over one half, fold, and slide onto a warm plate. Rest 30 seconds — the inside finishes creamy by itself.

Variations: (1) Mushroom & thyme — sauté 4 sliced mushrooms in the butter 2 minutes first. (2) Smoked salmon & dill — fold in 30 g salmon and lemon, not the cheese.

Tips: (1) Cold butter, not oil — it browns and flavours the eggs. (2) Take the pan off 10 seconds early; the eggs finish on the plate. (3) Never add milk — it steams the eggs rubbery.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY.length} characters)`);
