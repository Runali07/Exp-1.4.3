const { createClient } = require("redis");

const redisClient = createClient({
  username: "default",
  password: "lgzKpGgAXjtYUK3oPP4TdVdtr1EQPUMN",
  socket: {
    host: "redis-10222.c240.us-east-1-3.ec2.cloud.redislabs.com",
    port: 10222
  }
});

redisClient.on("error", (err) => {
  console.log("Redis Client Error:", err);
});

module.exports = redisClient;