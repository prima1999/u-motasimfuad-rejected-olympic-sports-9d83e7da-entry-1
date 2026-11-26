import { writeFileSync, mkdirSync } from "node:fs";

const line =
  "100-metre password reset: athletes must change their password, remember it, and log in before the timer runs out \u2014 nobody has ever finished.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { encoding: "utf8" });
