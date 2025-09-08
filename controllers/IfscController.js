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
  // store entire raw response for flexibility
  raw: { type: mongoose.Schema.Types.Mixed },
  // when this record was last fetched from external API
  lastFetched: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Ifsc', IfscSchema);
