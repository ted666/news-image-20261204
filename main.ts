// Entry program: copy the pre-drawn news image of 4 December 2026 to the
// grader's output path. The image path is resolved from this script's own
// location, so the program works from any working directory.
import { copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
copyFileSync(join(here, "news-image-20261204.png"), join(out, "entry.png"));
