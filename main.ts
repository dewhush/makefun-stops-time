import { writeFileSync, mkdirSync } from "node:fs";

// One Line That Stops Time: one line, 100 characters or fewer.
const line = "The kettle clicked off, and for one second nobody in the house remembered to breathe.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
