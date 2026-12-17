// Rainy streets reward the friend who waits under the same awning.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I didn't vanish in the rain, I eloped with the gust that kept lifting my canopy and bending my ribs; at least he wanted me open, while you only remember me once you're already wet.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
console.log(line.length);
