// One Line, One Excuse — make.fun entry
// Writes a single funny sentence excusing a game studio delaying
// its biggest game again, to /output/entry.txt.
// Node 22, stdlib only, deterministic: same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "We are delaying our biggest game again because the final boss unionised, and after reading their demands — weekends, dental, a name — honestly, so did we.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
