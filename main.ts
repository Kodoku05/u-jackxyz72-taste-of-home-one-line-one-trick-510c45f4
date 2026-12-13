const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const line = "Mum's tempe bacem: fry the sweet, soy-braised slabs for 30 seconds a side so the edges sizzle into sticky caramel — my brother still calls the crispest corner his inheritance.";

try {
  // Count Unicode code points, matching the competition's text gate.
  const count = [...line].length;
  if (count < 1 || count > 200 || !line.trim() || /[\r\n\u2028\u2029]/u.test(line)) {
    throw new Error('Entry must be one nonblank line of 1–200 Unicode code points.');
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  if (!outputDir) {
    throw new Error('MAKEFUN_OUTPUT_DIR must name a directory when set.');
  }
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Failed to write entry: ${message}`);
  process.exitCode = 1;
}
