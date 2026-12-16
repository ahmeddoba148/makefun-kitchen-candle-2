// Kitchen Candle: an original DIY scented candle inspired by the public
// notes of Mahogany Teakwood (rich mahogany, black teakwood, dark oak,
// frosted lavender). Not the proprietary formula. Output under 1000 chars.
// The blend is data, not prose: mahogany leads, teakwood and oak give
// the dark woody body, and a small lavender share keeps it frosted
// rather than floral. Totals are computed so the grams always sum.
const waxGrams = 184;
const blend = [
  { name: "Mahogany fragrance oil", grams: 6 },
  { name: "Black teakwood fragrance oil", grams: 5 },
  { name: "Dark oak fragrance oil", grams: 3 },
  { name: "Frosted lavender fragrance oil", grams: 2 },
];
const fragranceGrams = blend.reduce((sum, oil) => sum + oil.grams, 0);
const totalGrams = waxGrams + fragranceGrams;
const rows = blend.map((oil) => `- ${oil.name}: ${oil.grams} g`).join("\n");

console.log(`Kitchen Candle — inspired by Mahogany Teakwood's public notes
Original home recipe, not the proprietary formula.

For one ${totalGrams} g candle in an 8 cm heatproof jar:
- Soy wax: ${waxGrams} g
${rows}
Fragrance load: ${fragranceGrams} g (${((fragranceGrams / totalGrams) * 100).toFixed(0)}% of the candle). Wick: CD-12 cotton, centred.

1. Fix the wick to the jar base and hold it centred.
2. Melt the wax in a double boiler to 75°C, never over direct heat.
3. Cool to 60°C, add all fragrance oils, stir gently for 2 minutes.
4. Pour slowly at 55°C, tap the jar to release bubbles, and top up
   any sinkhole after 1 hour.
5. Cure 14 days in a cool, dark place before the first burn; the
   woods deepen and the lavender softens.

Burn safety: trim the wick to 5 mm, burn at most 4 hours at a time
on a heatproof surface, and never leave it unattended.`);
