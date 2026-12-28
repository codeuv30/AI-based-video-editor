import { v2 } from "cloudinary";
import CONFIG from "./config.js";

v2.config({
    api_key: CONFIG.CLOUDINARY_API_KEY,
    api_secret: CONFIG.CLOUDINARY_API_SECRET,
    cloud_name: CONFIG.CLOUDINARY_CLOUD_NAME
});

export default v2;