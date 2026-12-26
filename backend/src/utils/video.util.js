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
