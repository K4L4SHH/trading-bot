const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY);

class GeminiAI {
  static async analyzeAsset(assetName, currentPrice, buyPrice, sellPrice, historicalData = '') {
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
      
      const prompt = `Tu es un expert en trading crypto et trading sur action.
      
Analyse l'actif suivant et donne une recommandation:

Actif: ${assetName}
Prix actuel: $${currentPrice}
Prix d'achat recommandé: $${buyPrice}
Prix de vente recommandé: $${sellPrice}
${historicalData ? `Données historiques: ${historicalData}` : ''}

Réponse courte et claire:
1. Recommandation (ACHETER/VENDRE/ATTENDRE)
2. Raison en 1-2 lignes
3. Niveau de confiance (HAUTE/MOYENNE/BASSE)
4. Prochain prix cible

Réponds en français.`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error in Gemini AI:', error);
      return 'Erreur lors de l\'analyse IA. Veuillez rééssayer.';
    }
  }

  static async getMarketSentiment(assets) {
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
      
      const assetsInfo = assets.map(a => 
        `${a.name} (${a.symbol}): $${a.targetPrice}`
      ).join('\n');

      const prompt = `Donne le sentiment général du marché crypto en 2-3 lignes basé sur ces actifs:
${assetsInfo}

Réponds en français.`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error getting market sentiment:', error);
      return 'Sentiment du marché indisponible.';
    }
  }
}

module.exports = GeminiAI;
