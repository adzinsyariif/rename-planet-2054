import { mkdirSync, writeFileSync } from "node:fs";

// Rename the Planet: one funny new name for a planet in our solar system,
// plus the why, in a single line under 200 characters.
//
// Chosen planet: Venus. Two traits belong to Venus alone: it spins
// backwards (retrograde), and it spins so slowly that one Venus day
// (243 Earth days) lasts longer than one Venus year (225 Earth days).
// The new name turns that into a person who cannot move on.

const entry: string =
  "Venus is now The Ex Who Won't Move On: it spins backwards so slowly that its day outlasts its year — it's still replaying yesterday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
