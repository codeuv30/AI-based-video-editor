export const getAssetType = (result) => {
  if (result.resource_type === "image") {
    return "image";
  }

  if (result.resource_type === "video" && result.is_audio) {
    return "audio";
  }

  if (result.resource_type === "video" && !result.is_audio) {
    return "video";
  }

  throw new Error("Unsupported asset type");
};