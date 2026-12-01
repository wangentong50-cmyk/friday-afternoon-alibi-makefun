// The Friday afternoon alibi: a rock-solid defence, witnessed by a mouse.
// The mouse moved every four minutes, all by itself, purely by coincidence.
// Nothing suspicious about that at all.
import { mkdirSync, writeFileSync } from "node:fs";

function assembleAlibi(): string {
  const claim = "I was absolutely at my desk all Friday afternoon";
  const witness = "just ask my mouse, which moved itself every four minutes on the dot";
  const closer = "purely by coincidence.";
  return `${claim} — ${witness}, ${closer}`;
}

const alibi = assembleAlibi();
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", alibi, "utf8");
console.log(alibi);
