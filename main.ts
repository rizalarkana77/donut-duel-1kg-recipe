// Donut Duel entry (Node 22, standard library only): writes one complete donut recipe for
// 1 kg of high-protein flour to /output/entry.txt (UTF-8, under the 1000-character gate).
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const RECIPE = [
  'THE 1 KG HIGH-PROTEIN DONUT (makes ~24)',
  '',
  'Ingredients: 1,000 g high-protein bread flour; 500 ml warm milk (40°C); 100 g sugar; 14 g instant yeast; 4 yolks; 100 g soft butter; 12 g salt; oil for frying.',
  '',
  'Steps:',
  '1. Stir yeast + 1 tbsp sugar into milk; rest 5 min, foamy.',
  '2. Mix flour, rest of sugar, salt, yolks, yeasty milk. Knead 5 min, add butter, knead 10 min until smooth, elastic.',
  '3. Cover, proof 60 min at 28-30°C until doubled.',
  '4. Roll 1.5 cm thick, cut rings (8 cm cutter, 3 cm hole). Proof 30-40 min, puffy.',
  '5. Fry at 170-175°C, 60-90 sec per side, golden. Drain on a rack.',
  '',
  'Glaze 1 vanilla: 200 g icing sugar + 4 tbsp milk + 1 tsp vanilla; dip warm.',
  'Glaze 2 chocolate: melt 150 g dark chocolate + 2 tbsp butter; dip, sprinkles.',
  '',
  'Fail-proof tips:',
  '1. Oil under 170°C = greasy donuts. Use a thermometer; fry 3-4 at a time so heat holds.',
  '2. Under-proofed dough fries dense. Wait for doubled size, slow spring-back when poked.',
  '3. Drain on a rack, never paper: trapped steam makes donuts soggy.',
].join('\n');

if (RECIPE.length > 1000) throw new Error(`recipe is ${RECIPE.length} chars, gate is 1000`);

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), RECIPE);
