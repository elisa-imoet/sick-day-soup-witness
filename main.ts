// One Line: The Funniest Excuse for Calling in Sick
// Writes the single entry line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I called in sick, then hid behind the velvet couch all day whenever the doorbell rang, in case my boss sent truffle soup—and a witness.";

// Gate guard: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only white space, on one line.
if (line.length < 1 || line.length > 160 || !line.trim() || line.includes("\n")) {
  throw new Error(`entry gate failed: ${line.length} chars`);
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line + "\n", "utf8");
console.log(`wrote ${line.length} chars to ${outputDir}/entry.txt`);
