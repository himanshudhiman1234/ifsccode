const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const config = require('./config/db');
const { connectRedis } = require('./redisClient');
const ifscRoutes = require('./routes/ifscRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/ifsc', ifscRoutes);

app.get('/', (req, res) => res.send('IFSC Service is up'));

// start
async function start() {
  try {
    await mongoose.connect(config.mongoUri, {});

    console.log('MongoDB connected');

    await connectRedis();
    console.log('Redis connected');

    app.listen(config.port, () => {
      console.log(`Server listening on port ${config.port}`);
      console.log(`GET /api/ifsc/:code e.g. /api/ifsc/HDFC0CAGSBK`);
    });
  } catch (err) {
    console.error('Startup error', err);
    process.exit(1);
  }
}

start();
