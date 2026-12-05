import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The image is rendered at build time into entry.png next to this file.
// This program only copies it to the output directory, so both runs
// of the program write exactly the same bytes.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = new URL("./entry.png", import.meta.url);

mkdirSync(outDir, { recursive: true });
copyFileSync(entry, join(outDir, "entry.png"));
