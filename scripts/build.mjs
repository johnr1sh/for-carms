import { cp, mkdir, readdir, rm, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const sourceAssets = path.join(root, "assets");
const output = path.join(root, "dist");
const outputAssets = path.join(output, "assets", "optimized");

const formatBytes = value => {
  if (value < 1024) return value + " B";
  if (value < 1024 * 1024) return (value / 1024).toFixed(1) + " KB";
  return (value / (1024 * 1024)).toFixed(2) + " MB";
};

async function buildSite() {
  await rm(output, { recursive: true, force: true });
  await mkdir(outputAssets, { recursive: true });
  await cp(path.join(root, "index.html"), path.join(output, "index.html"));

  const entries = await readdir(sourceAssets);
  const sources = entries.filter(name => /\.(jpe?g|png|webp)$/i.test(name));
  if (sources.length !== 11) {
    throw new Error("Expected 11 source photos, found " + sources.length + ".");
  }

  let originalBytes = 0;
  let outputBytes = 0;
  sharp.concurrency(2);

  for (const name of sources) {
    const source = path.join(sourceAssets, name);
    const original = await stat(source);
    originalBytes += original.size;
    const stem = path.parse(name).name;

    for (const size of [
      { suffix: "small", width: 800, quality: 70 },
      { suffix: "large", width: 1600, quality: 76 }
    ]) {
      const destination = path.join(outputAssets, stem + "-" + size.suffix + ".webp");
      await sharp(source, { failOn: "none" })
        .rotate()
        .resize({
          width: size.width,
          height: size.width,
          fit: "inside",
          withoutEnlargement: true
        })
        .webp({
          quality: size.quality,
          effort: 6,
          smartSubsample: true
        })
        .toFile(destination);

      const result = await stat(destination);
      outputBytes += result.size;
    }
  }

  const saving = originalBytes > 0 ? (1 - outputBytes / (originalBytes * 2)) * 100 : 0;
  console.log("Optimized " + sources.length + " photos into " + (sources.length * 2) + " WebP sizes.");
  console.log("Source photos: " + formatBytes(originalBytes));
  console.log("Two-size WebP output: " + formatBytes(outputBytes));
  console.log("Average reduction per served size: " + Math.max(0, saving).toFixed(1) + "%");
}

buildSite().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
