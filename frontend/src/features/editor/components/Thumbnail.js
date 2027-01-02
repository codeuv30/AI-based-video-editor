const AUDIO_THUMBNAIL = "/images/music.webp";
const seconds = new Map(); // one random frame per video, kept while the page is open

export const getThumbnail = (asset) => {
  if (!asset) return null;
  if (asset.type === "audio") return AUDIO_THUMBNAIL;
  if (asset.type === "image") return asset.fileUrl;
  if (!seconds.has(asset._id)) {
    seconds.set(asset._id, (Math.random() * (asset.duration ?? 0) * 0.9).toFixed(1));
  }
  // Cloudinary returns a frame as a JPG: so_ picks the second, w_ the width.
  return asset.fileUrl
    .replace("/upload/", `/upload/so_${seconds.get(asset._id)},w_320/`)
    .replace(/\.\w+$/, ".jpg");
};