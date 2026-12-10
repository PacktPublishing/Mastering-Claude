import { createWriteStream, mkdirSync } from "fs";
import { get } from "https";
import { join } from "path";

const BASE_URL = "https://unpkg.com/@ffmpeg/core@0.12.6/dist/esm/";
const FILES = ["ffmpeg-core.js", "ffmpeg-core.wasm", "ffmpeg-core.worker.js"];
const OUT_DIR = join(process.cwd(), "public", "ffmpeg");

mkdirSync(OUT_DIR, { recursive: true });

for (const file of FILES) {
  const url = BASE_URL + file;
  const dest = join(OUT_DIR, file);
  console.log(`Downloading ${file}...`);
  get(url, (res) => {
    res.pipe(createWriteStream(dest));
    res.on("end", () => console.log(`  ✓ ${file}`));
  }).on("error", (err) => console.error(`  ✗ ${file}: ${err.message}`));
}
