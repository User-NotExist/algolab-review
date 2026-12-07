// Compiles every solution in lib/problems.ts with g++ and runs it on its samples.
// Usage: bun run check:samples   (needs g++ on PATH)
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { problems } from "../lib/problems";

const dir = mkdtempSync(join(tmpdir(), "algolab-"));
let failures = 0;
let cases = 0;

for (const p of problems) {
  const src = join(dir, `${p.id}.cpp`);
  const exe = join(dir, p.id);
  writeFileSync(src, p.code);
  const build = Bun.spawnSync(["g++", "-O2", "-std=c++17", "-o", exe, src]);
  if (build.exitCode !== 0) {
    console.log(`COMPILE FAIL ${p.id}\n${build.stderr.toString()}`);
    failures++;
    continue;
  }
  p.samples.forEach((s, i) => {
    cases++;
    const run = Bun.spawnSync([exe], { stdin: Buffer.from(s.input) });
    const got = run.stdout.toString().trim().split(/\s+/).join(" ");
    const want = s.output.trim().split(/\s+/).join(" ");
    if (got !== want) {
      failures++;
      console.log(`FAIL ${p.id} sample ${i + 1}: got "${got}", expected "${want}"`);
    }
  });
}

console.log(`${problems.length} problems, ${cases} samples, ${failures} failures`);
process.exit(failures ? 1 : 0);
