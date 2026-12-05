import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "All checks green, app completely dead. My best theory: the tests were only ever testing each other.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
