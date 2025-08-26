const redis = require("redis");

const redisClient = redis.createClient({
  url: process.env.REDIS_URI
});

redisClient.on("connect", () => console.log("Redis Connected ✅"));
redisClient.on("error", (err) => console.error("Redis Error ❌", err));

redisClient.connect();

module.exports = redisClient;
