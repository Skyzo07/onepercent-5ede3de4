import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Please, one outlet. I have carried your maps, your money and your ex's texts \u2014 I ask for a wall.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
