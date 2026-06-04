const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  telegramId: {
    type: Number,
    required: true,
    unique: true
  },
  username: String,
  firstName: String,
  lastName: String,
  assets: [{
    assetId: String,
    notifications: Boolean,
    priceAlerts: [{
      price: Number,
      type: String, // 'above' or 'below'
      triggered: Boolean
    }]
  }],
  settings: {
    notificationsEnabled: { type: Boolean, default: true },
    language: { type: String, default: 'fr' },
    timezone: String
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
