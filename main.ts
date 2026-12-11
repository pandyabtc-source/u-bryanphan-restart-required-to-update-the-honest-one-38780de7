import * as fs from "node:fs";
import * as path from "node:path";

// One honest popup line, assembled from three fragments.
// No trailing newline: the file holds exactly the 179-character line.
const fragments = [
  "Restart Required: we'll close your 40 unsaved tabs, ",
  "forget what you were doing, and pretend this update ",
  "was worth it. [Restart Now] [Remind Me Later (we both know you won't save)]",
];
const line = fragments.join("");

const dir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
fs.mkdirSync(dir, { recursive: true });
const dest = path.join(dir, "entry.txt");
fs.writeFileSync(dest, line, "utf8");
if (fs.readFileSync(dest, "utf8") !== line) {
  throw new Error("entry.txt does not match");
}
