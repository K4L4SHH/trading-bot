const axios = require('axios');
const cheerio = require('cheerio');

class TradingViewScraper {
  static async getPriceFromUrl(url) {
    try {
      // Note: TradingView bloque les scrapers simples
      // Cette est une approche alternative avec l'API publique
      
      // Extrait le symbole de l'URL
      const match = url.match(/\/symbols\/([A-Z0-9]+)/);
      if (!match) {
        return null;
      }

      const symbol = match[1];
      
      // Utilise une API alternative (exemple: CoinGecko pour crypto)
      if (symbol.includes('BTC')) {
        return await this.getCryptoPriceFromAPI('bitcoin');
      } else if (symbol.includes('ETH')) {
        return await this.getCryptoPriceFromAPI('ethereum');
      }
      
      return null;
    } catch (error) {
      console.error('Error scraping TradingView:', error);
      return null;
    }
  }

  static async getCryptoPriceFromAPI(cryptoId) {
    try {
      const response = await axios.get(
        `https://api.coingecko.com/api/v3/simple/price?ids=${cryptoId}&vs_currencies=usd`,
        { timeout: 5000 }
      );
      
      const price = response.data[cryptoId]?.usd;
      return price || null;
    } catch (error) {
      console.error('Error fetching crypto price:', error.message);
      return null;
    }
  }

  static async validateTradingViewUrl(url) {
    try {
      if (!url.includes('tradingview.com/symbols/')) {
        return false;
      }
      
      const response = await axios.head(url, { timeout: 5000 });
      return response.status === 200;
    } catch (error) {
      return false;
    }
  }
}

module.exports = TradingViewScraper;
