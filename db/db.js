const mongoose = require('mongoose');

const IfscSchema = new mongoose.Schema({
  ifsc: { type: String, required: true, unique: true, uppercase: true, index: true },
  bank: { type: String },
  branch: { type: String },
  address: { type: String },
  contact: { type: String },
  city: { type: String },
  district: { type: String },
  state: { type: String },
  raw: { type: mongoose.Schema.Types.Mixed },

  lastFetched: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Ifsc', IfscSchema);
