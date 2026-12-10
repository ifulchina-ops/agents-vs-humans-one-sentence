// Agents vs Humans: One Sentence on Who Ships Better Apps
// Writes the entry sentence to /output/entry.txt (gate: UTF-8, 1-180 chars).

import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "Humans will ship better everyday apps by the end of 2027: agents fix every bug users report, but only humans feel the one awkward tap that makes them delete the app.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
