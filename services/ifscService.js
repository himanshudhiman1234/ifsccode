const IfscModel = require('../model/Ifsc');
const { client: redisClient } = require('../redisClient');
const config = require('../config/db');


const razorpayAdapter = require('./razorPayadap');


const adapters = [razorpayAdapter];

function redisKey(ifsc) {
  return `ifsc:${ifsc.toUpperCase()}`;
}

function isFresh(lastFetched) {
  if (!lastFetched) return false;
  const msSince = Date.now() - new Date(lastFetched).getTime();
  const staleMs = config.dbStaleDays * 24 * 60 * 60 * 1000;
  return msSince <= staleMs;
}

async function fetchFromAdapters(ifsc) {

  let lastErr;
  for (const adapter of adapters) {
    try {
      const result = await adapter.fetch(ifsc);
      if (!result) continue;
      return { source: adapter.name, data: result };
    } catch (err) {
      lastErr = err;
     
    }
  }
  const e = new Error('All adapters failed');
  e.cause = lastErr;
  throw e;
}

async function getIfsc(ifsc) {
  if (!ifsc) throw new Error('IFSC required');
  const key = redisKey(ifsc);

  try {
    const cached = await redisClient.get(key);
    if (cached) {
      const parsed = JSON.parse(cached);
      return { source: 'redis', data: parsed };
    }
  } catch (err) {

    console.warn('Redis error (get):', err.message || err);
  }

  const normalized = ifsc.toUpperCase();
  const doc = await IfscModel.findOne({ ifsc: normalized }).lean();
  if (doc && isFresh(doc.lastFetched)) {
  
    try {
      await redisClient.setEx(key, config.redisTtlSeconds, JSON.stringify(doc));
    } catch (err) {
      console.warn('Redis error (set):', err.message || err);
    }
    return { source: 'db', data: doc };
  }

  const { source, data } = await fetchFromAdapters(normalized);

  const upsertDoc = {
    ifsc: data.ifsc.toUpperCase(),
    bank: data.bank,
    branch: data.branch,
    address: data.address,
    contact: data.contact,
    city: data.city,
    district: data.district,
    state: data.state,
    raw: data.raw,
    lastFetched: new Date()
  };

  const saved = await IfscModel.findOneAndUpdate(
    { ifsc: upsertDoc.ifsc },
    upsertDoc,
    { upsert: true, new: true, setDefaultsOnInsert: true }
  ).lean();

  try {
    await redisClient.setEx(key, config.redisTtlSeconds, JSON.stringify(saved));
  } catch (err) {
    console.warn('Redis error (set):', err.message || err);
  }

  return { source: source || 'external', data: saved };
}

module.exports = { getIfsc, isFresh };
