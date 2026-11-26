import { mkdirSync, writeFileSync } from "node:fs";

// No jam joke: the printer's grievance is the missing cyan, and "legally sepia" is the revenge.
const entry = "Sorry. I have been out of cyan since Tuesday and I chose violence: your photos are now legally sepia.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
console.log(`chars: ${entry.length}`);
