import { readFile } from "node:fs/promises";

const proceduralPrompt = await readFile(
  new URL("./prompts/legitimateInstructions.md", import.meta.url),
  "utf8",
);

console.log({
  sourceContainsCRLF: proceduralPrompt.includes("\r\n"),
  sourceContainsLF: proceduralPrompt.includes("\n"),
  rawSource: JSON.stringify(proceduralPrompt),
});
