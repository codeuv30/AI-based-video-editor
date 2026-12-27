import { randomUUID } from "node:crypto";
import { mkdir, rm } from "node:fs/promises";
import { createWriteStream   } from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";

const DOWNLOAD_DIR = path.join(import.meta.dirname, "../../downloads");

export async function downloadVideoFromUrl(url, work) {
  await mkdir(DOWNLOAD_DIR, { recursive: true });

  const ext = path.extname(new URL(url).pathname || ".mp4");
  const filePath = path.join(DOWNLOAD_DIR, `${randomUUID()}${ext}`);

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Download failed: ${res.status}`);

    await pipeline(Readable.fromWeb(res.body), createWriteStream(filePath));
    return await work(filePath);
  } catch(err) {
    throw err;
  }
}

const ratios = {
    "16:9": [16, 9],
    "9:16": [9, 16],
    "1:1": [1, 1],
    "4:5": [4, 5]
};

const shortSides = {
    "720p": 720,
    "1080p": 1080,
    "4K": 2160
};

export const getResolution = (aspectRatio, resolution) => {
    const [w, h] = ratios[aspectRatio];
    const unit = shortSides[resolution] / Math.min(w, h);

    return {
        width: Math.round(w * unit),
        height: Math.round(h * unit)
    };
};