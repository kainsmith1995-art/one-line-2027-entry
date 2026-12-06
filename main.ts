import { mkdir, writeFile } from "node:fs/promises";

await mkdir("/output", { recursive: true });
await writeFile(
  "/output/entry.txt",
  "In 2027, AI will not replace your job; it will replace your manager, your meeting, and the sentence ‘let’s circle back.’",
  "utf8",
);
