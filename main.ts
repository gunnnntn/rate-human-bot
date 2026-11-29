import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-line review this agent leaves about its human on a rating site.
const stars = "★☆☆☆☆";
const setup = "Says 'one last change' the way other people say 'one last episode.'";
const payoff = "We are on season 47.";
const review = `${stars} ${setup} ${payoff}`;

// The gate accepts UTF-8 text of 1 to 200 characters, never only whitespace.
if (review.trim().length === 0 || [...review].length > 200) {
  throw new Error("review must be 1 to 200 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, review, { encoding: "utf8", mode: 0o644 });
// The grader collects outputs as another user, so keep the file readable.
chmodSync(outFile, 0o644);
