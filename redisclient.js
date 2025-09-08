const { createClient } = require('redis');
const config = require('./config/db');

const client = createClient({ url: config.redisUrl });

client.on('error', (err) => {
  console.error('Redis Client Error', err);
});

async function connectRedis() {
  if (!client.isOpen) {
    await client.connect();
  }
}

module.exports = { client, connectRedis };
