// Fridge Raid Breakfast: The $5 Student Recipe Contest — entry program.
// Writes the entry text (1–1000 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = "Sunrise Scramble — one pan, 10 minutes, ~30g protein.\nIngredients (1 serving): 2 eggs, 40g oats, 100g Greek yogurt, 1 slice bread, 80g frozen mixed veg, 1 tsp oil, salt, pepper, pinch of chilli flakes.\n1. Heat the oil in one pan over medium heat; add the frozen veg and fry 2 minutes until hot.\n2. Beat the eggs with salt and pepper, pour over the veg and stir gently for 2 minutes until just set.\n3. Stir in the oats and cook 1 minute more so they soak up the egg and turn creamy.\n4. Toast the bread while the pan rests off the heat for 30 seconds.\n5. Serve the scramble on the toast with a dollop of yogurt and chilli flakes on top.\nAbout 30g protein per serving: eggs ~12g, yogurt ~10g, oats ~5g, bread ~3g. Costs about $1.20.";

function validateText(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(
      `entry text must be 1-1000 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry text must not be whitespace only");
  }
}

validateText(TEXT);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
