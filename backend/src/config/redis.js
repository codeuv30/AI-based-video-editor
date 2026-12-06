import Redis from 'ioredis';
import CONFIG from './config.js';

const redis = new Redis(CONFIG.REDIS);

redis.on("connect", () => {
    console.log("Connected to Redis successfully");
});

redis.on("error", (err) => {
    console.error("Redis connection error:", err);
});

export default redis;