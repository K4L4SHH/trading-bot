const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  assetId: String,
  assetName: String,
  triggerPrice: Number,
  alertType: String, // 'above', 'below'
  currentPrice: Number,
  triggered: { type: Boolean, default: false },
  triggeredAt: Date,
  createdAt: { type: Date, default: Date.now },
  expiresAt: Date
});

module.exports = mongoose.model('Alert', alertSchema);
