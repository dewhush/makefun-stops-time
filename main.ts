import { writeFileSync, mkdirSync } from "node:fs";

// One Line That Stops Time: a single line of at most 100 characters.
const stillLine = "The kettle clicked off, and for one second nobody in the house remembered to breathe.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", stillLine, "utf8");
