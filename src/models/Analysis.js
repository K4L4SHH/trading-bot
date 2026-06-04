const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  assetId: String,
  assetName: String,
  price: Number,
  recommendation: String, // ACHETER, VENDRE, ATTENDRE
  confidence: String, // HAUTE, MOYENNE, BASSE
  analysis: String,
  targetPrice: Number,
  createdAt: { type: Date, default: Date.now }
});

// Index pour les recherches rapides
analysisSchema.index({ userId: 1, createdAt: -1 });
analysisSchema.index({ assetId: 1, createdAt: -1 });

module.exports = mongoose.model('Analysis', analysisSchema);
