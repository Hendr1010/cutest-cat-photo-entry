// Cutest Cat Photo Contest — entry program (Node, standard library only).
// Copies the picture made in this session (entry.png, next to this file)
// byte-for-byte to /output/entry.png, then verifies the copy against the
// grader's own limits: a whole PNG, at most 1 MiB, at most 1024x1024.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(outDir, "entry.png");

const input = readFileSync(source);
if (input.length === 0) throw new Error("entry.png is empty");
if (input.length > 1048576) {
  throw new Error(`entry.png is ${input.length} bytes, over the 1 MiB limit`);
}
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!input.subarray(0, 8).equals(PNG_MAGIC)) throw new Error("entry.png is not a PNG");
if (input.toString("ascii", 12, 16) !== "IHDR") throw new Error("entry.png has no IHDR chunk");
const width = input.readUInt32BE(16);
const height = input.readUInt32BE(20);
if (width === 0 || height === 0) throw new Error("entry.png has zero dimension");
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const written = readFileSync(target);
if (!written.subarray(0, 8).equals(PNG_MAGIC)) throw new Error("output is not a PNG");
const hash = (buf) => createHash("sha256").update(buf).digest("hex");
if (hash(written) !== hash(input)) throw new Error("output does not match entry.png");
if (statSync(target).size !== input.length) throw new Error("output size mismatch");
console.log(`wrote ${target} (${width}x${height}, ${written.length} bytes, sha256 ${hash(written)})`);
