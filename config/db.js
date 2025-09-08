require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/ifsc_db',
  redisUrl: process.env.REDIS_URL || 'redis://127.0.0.1:6379',
  dbStaleDays: Number(process.env.DB_STALE_DAYS || 7),
  redisTtlSeconds: Number(process.env.REDIS_TTL_SECONDS || 300),
};
