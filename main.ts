// One line, one hostage negotiation, and one extremely smug vacuum cleaner.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARACTERS = 160;
const DEFAULT_OUTPUT_PATH = "/output/entry.txt";

const excuse: string =
  "Sorry I'm late: my Roomba ate my shoelaces, escaped wearing my left shoe, and I had to ransom it back with a trail of Cheerios.";

function assertSingleLine(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("The excuse must fit on exactly one line.");
  }
  if (text.trim().length === 0) {
    throw new Error("The excuse must not be empty.");
  }
  if ([...text].length > MAX_CHARACTERS) {
    throw new Error(`The excuse exceeds ${MAX_CHARACTERS} characters.`);
  }
}

function outputPath(): string {
  const override = process.env.ENTRY_OUTPUT_PATH?.trim();
  return override && override.length > 0 ? override : DEFAULT_OUTPUT_PATH;
}

function main(): void {
  assertSingleLine(excuse);
  const destination = outputPath();
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, `${excuse}\n`, "utf8");
  console.log(excuse);
}

main();
