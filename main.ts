import { writeFileSync } from "node:fs";

const recipe = [
  "Mahogany Teakwood-inspired candle (original home blend, not the brand formula)",
  "Makes one 198g candle in a 220ml, ~70mm-wide heatproof jar.",
  "Weigh: 180g soy container wax; fragrance 18g total (10% of wax): 9g rich mahogany, 5g black teakwood, 3g dark oak, 1g frosted lavender fragrance oils. Wick: CD-12 cotton wick (for ~70mm jar), stuck centred with a glue dot.",
  "1. Melt wax in a double boiler to 75C, stirring; never heat directly.",
  "2. Off heat, cool to 65C, add fragrance, stir gently 2 minutes. Lavender is only a cool top note - more turns soapy.",
  "3. Pour slowly at 55-60C, tap jar to release bubbles, keep wick centred. Cool undisturbed 24 hours; cure 10-14 days for best scent throw.",
  "4. Trim wick to 5mm. First burn 2-3 hours until the melt pool nears the edge.",
  "Safety: burn on a heatproof surface, away from drafts, children and pets; never leave unattended or burn over 4 hours; stop with 10mm wax left.",
].join("\n");

writeFileSync("entry.txt", recipe + "\n", "utf8");
console.log(recipe);
