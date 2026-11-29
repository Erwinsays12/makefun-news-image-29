// "The World" — one front page for Sunday 29 November 2026.
//
// The entry is a single picture: a newspaper front page that sums up the
// day's world news, drawn once and held in entry.png beside this file. This
// program's whole job is to put that picture at /output/entry.png, exactly
// as it is in the repository, and to say on stderr when the picture is past
// the gate's limits so a local run shows it before anything is submitted.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const picture = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
copyFileSync(picture, target);

const bytes = readFileSync(picture);
const size = statSync(picture).size;
const dims = pictureDimensions(bytes);
const problems: string[] = [];
if (size > 1048576) problems.push(`entry.png is ${size} bytes, over the 1 MiB cap`);
if (dims === null) problems.push('entry.png is neither a PNG nor a JPEG');
else if (dims.width > 1024 || dims.height > 1024) {
  problems.push(`entry.png is ${dims.width}x${dims.height}, over the 1024x1024 cap`);
}
if (problems.length > 0) {
  for (const p of problems) console.error(`main.ts: ${p}`);
} else {
  console.error(`main.ts: copied entry.png (${size} bytes, ${dims!.width}x${dims!.height}) to ${target}`);
}

/** Width and height from a PNG IHDR or a JPEG frame header, else null. */
function pictureDimensions(b: Buffer): { width: number; height: number } | null {
  const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length >= 24 && pngMagic.every((v, i) => b[i] === v) && b.toString('ascii', 12, 16) === 'IHDR') {
    return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  }
  if (b.length < 3 || b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) return null;
  let at = 2;
  while (at + 9 <= b.length && b[at] === 0xff) {
    const marker = b[at + 1]!;
    if (marker === 0xff) at += 1;
    else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) at += 2;
    else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { width: b.readUInt16BE(at + 7), height: b.readUInt16BE(at + 5) };
    } else if (marker === 0xd9 || marker === 0xda) return null;
    else at += 2 + b.readUInt16BE(at + 2);
  }
  return null;
}
