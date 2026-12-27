import "dotenv/config";

if(!process.env.PORT) {
    throw new Error("PORT is not defined in the environment variables.");
}

if(!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not defined in the environment variables.");
}

if(!process.env.REDIS_HOST || !process.env.REDIS_PORT || !process.env.REDIS_PASSWORD) {
    throw new Error("REDIS configuration is not fully defined in the environment variables.");
}

if(!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined in the environment variables.");
}

if(!process.env.CLOUDINARY_CLOUD_NAME) {
    throw new Error("CLOUDINARY_CLOUD_NAME is not defined in the environment variables.");
}

if(!process.env.CLOUDINARY_API_KEY) {
    throw new Error("CLOUDINARY_CLOUD_NAME is not defined in the environment variables.");
}

if(!process.env.CLOUDINARY_API_SECRET) {
    throw new Error("CLOUDINARY_CLOUD_NAME is not defined in the environment variables.");
}

if(!process.env.BACKEND_URL) {
    throw new Error("BACKEND_URL is not defined in the environment variables.");
}

const CONFIG = {
    PORT: process.env.PORT,
    MONGO_URI: process.env.MONGO_URI,
    REDIS: { host: process.env.REDIS_HOST, port: process.env.REDIS_PORT, password: process.env.REDIS_PASSWORD },
    JWT_SECRET: process.env.JWT_SECRET,
    CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY,
    CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET,
    BACKEND_URL: process.env.BACKEND_URL
};

export default CONFIG;