import { mkdirSync, writeFileSync } from "node:fs";

// One-line roast of Go: its famously verbose, repetitive error handling.
const entry = "Go's error handling is writing `if err != nil` so often your fingers qualify for workers' comp.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`(${entry.length} chars)`);
