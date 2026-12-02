#!/usr/bin/env node
/**
 * Drop-in MP4 -> Scroll Frame Sequence Extractor
 *
 * Usage:
 *   npm run extract-frames -- path/to/hero-video.mp4
 *   (Defaults to raw/hero-desktop.mp4 -> public/frames/hero/frame-001.jpg .. frame-048.jpg)
 *
 * For mobile vertical video:
 *   npm run extract-frames -- path/to/hero-mobile.mp4 --mobile
 */

import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { resolve } from "node:path";

const args = process.argv.slice(2);
const isMobile = args.includes("--mobile");
const inputArg = args.find((a) => !a.startsWith("--"));

const inputPath = resolve(
  process.cwd(),
  inputArg || (isMobile ? "raw/hero-mobile.mp4" : "raw/hero-desktop.mp4")
);
const outputDir = resolve(
  process.cwd(),
  isMobile ? "public/frames/hero-mobile" : "public/frames/hero"
);
const totalFrames = 48;

if (!existsSync(inputPath)) {
  console.error(
    `\n[extract-frames] Input MP4 not found at:\n  ${inputPath}\n\n` +
      `Drop an MP4 there or pass a path explicitly:\n` +
      `  npm run extract-frames -- ./my-hero-clip.mp4\n`
  );
  process.exit(1);
}

// Probe video duration via ffprobe so we extract exactly 48 evenly spaced frames
const probe = spawnSync(
  "ffprobe",
  [
    "-v",
    "error",
    "-show_entries",
    "format=duration",
    "-of",
    "default=noprint_wrappers=1:nokey=1",
    inputPath,
  ],
  { encoding: "utf-8" }
);

if (probe.error) {
  console.error(
    "[extract-frames] Could not find `ffmpeg` / `ffprobe` on PATH. Install FFmpeg (e.g. `winget install Gyan.FFmpeg`) and re-run."
  );
  process.exit(1);
}

const durationSec = Math.max(1, parseFloat(probe.stdout.trim()) || 5);
const fps = (totalFrames / durationSec).toFixed(4);

mkdirSync(outputDir, { recursive: true });
for (const existing of readdirSync(outputDir)) {
  if (/^frame-\d+\.(jpg|webp|png)$/i.test(existing)) {
    rmSync(resolve(outputDir, existing));
  }
}

const scaleFilter = isMobile
  ? "scale=1080:-2:flags=lanczos"
  : "scale=1920:-2:flags=lanczos";

console.log(
  `[extract-frames] Extracting ${totalFrames} scroll frames from ${inputPath} (${durationSec.toFixed(
    2
  )}s) -> ${outputDir} ...`
);

const extract = spawnSync(
  "ffmpeg",
  [
    "-y",
    "-i",
    inputPath,
    "-vf",
    `fps=${fps},${scaleFilter}`,
    "-frames:v",
    String(totalFrames),
    "-q:v",
    "3",
    resolve(outputDir, "frame-%03d.jpg"),
  ],
  { stdio: "inherit" }
);

if (extract.status !== 0) {
  console.error("[extract-frames] FFmpeg extraction failed.");
  process.exit(extract.status || 1);
}

console.log(
  `[extract-frames] Done! Generated ${totalFrames} frames in ${outputDir}. HeroScrollCanvas will pick them up automatically.`
);
