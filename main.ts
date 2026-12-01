// One Pack, One Seriously Upgraded Bowl
// Writes the full upgraded instant-noodle recipe to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). Gate: entry.txt must be UTF-8 text of 1-1000 characters,
// not only whitespace, and must hold the full recipe: exact amounts for the
// broth boost, protein, vegetables, egg and toppings, timed steps with heat
// levels, two variations and three tips.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `SMOKY MISO-BUTTER NOODLES - one 85 g pack, 12 min

BROTH BOOST: 500 ml water; 1 tbsp miso; 1 tsp soy sauce; 1 tsp sesame oil; 1/2 tsp chilli crisp; 1 garlic clove; 10 g butter.
PROTEIN: 1 egg; 60 g cooked chicken.
VEG: 40 g frozen peas; 1 spring onion sliced.
TOPPINGS: 1 tsp sesame seeds; 1 lime wedge.

1. Boil 500 ml water on high heat, 2 min. Add noodles; cook 2 min. Drain, keep 120 ml of it.
2. Same pan, medium: melt butter, fry garlic 30 sec. Stir in miso, soy, chilli crisp, 120 ml water; simmer 1 min.
3. Add noodles, peas, chicken; toss 1 min on medium heat.
4. Soft-boil egg 6 min in a second pan; peel, halve.
5. Serve: noodles, egg on top, onion, sesame, lime.

VARIATIONS
- Spicy peanut: swap butter for 1 tbsp peanut butter + 1 tsp sriracha.
- Green veggie: swap chicken for 60 g mushrooms; add 30 g spinach in step 3.

TIPS
1. Keep noodle water - its starch makes broth cling.
2. Never cook noodles past 3 min or they go soggy.
3. Add lime and sesame off the heat to stay bright.
`;

// Sections the judge brief requires: every one must be present in the text.
const REQUIRED = [
  "BROTH BOOST",
  "PROTEIN",
  "VEG",
  "TOPPINGS",
  "VARIATIONS",
  "TIPS",
  "85 g",
  "500 ml",
  "high heat",
  "medium heat",
];

function guard(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry length ${text.length} is outside the 1-1000 character gate`);
  }
  if (!text.trim()) {
    throw new Error("entry is only whitespace");
  }
  for (const section of REQUIRED) {
    if (!text.includes(section)) {
      throw new Error(`entry is missing required section: ${section}`);
    }
  }
  // The brief demands exactly two variations and three tips: count them.
  const variationLines = text.split("\n").filter((line) => line.startsWith("- "));
  if (variationLines.length < 2) {
    throw new Error(`entry has ${variationLines.length} variation(s), need at least 2`);
  }
  const tipsTail = text.split("TIPS\n")[1] ?? "";
  const tipLines = tipsTail.split("\n").filter((line) => /^\d\. /.test(line));
  if (tipLines.length < 3) {
    throw new Error(`entry has ${tipLines.length} tip(s), need at least 3`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
guard(RECIPE);
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} characters to ${join(outDir, "entry.txt")}`);
