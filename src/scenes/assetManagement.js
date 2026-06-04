const { Markup, WizardScene, BaseScene } = require('telegraf');
const DataManager = require('../utils/dataManager');
const TradingViewScraper = require('../utils/tradingViewScraper');

const addAssetScene = new WizardScene(
  'add_asset_wizard',
  
  // Step 1: Get asset name
  async (ctx) => {
    await ctx.reply(
      '📝 Quel est le nom de l\'actif?\n(Ex: Bitcoin, Ethereum, Apple)',
      Markup.removeKeyboard()
    );
    ctx.wizard.state.asset = {};
    return ctx.wizard.next();
  },
  
  // Step 2: Get symbol
  async (ctx) => {
    ctx.wizard.state.asset.name = ctx.message.text;
    await ctx.reply('Quel est le symbole?\n(Ex: BTC, ETH, AAPL)');
    return ctx.wizard.next();
  },

  // Step 3: Get TradingView URL
  async (ctx) => {
    ctx.wizard.state.asset.symbol = ctx.message.text.toUpperCase();
    await ctx.reply(
      '🔗 Collez le lien TradingView:\n(Ex: https://www.tradingview.com/symbols/BTCUSD/)'
    );
    return ctx.wizard.next();
  },

  // Step 4: Get buy price
  async (ctx) => {
    const url = ctx.message.text;
    const isValid = await TradingViewScraper.validateTradingViewUrl(url);
    
    if (!isValid) {
      await ctx.reply('❌ URL TradingView invalide. Veuillez rééssayer.');
      return;
    }
    
    ctx.wizard.state.asset.tradingViewUrl = url;
    await ctx.reply('Quel est le prix d\'achat recommandé? (en $)');
    return ctx.wizard.next();
  },

  // Step 5: Get sell price
  async (ctx) => {
    const buyPrice = parseFloat(ctx.message.text);
    if (isNaN(buyPrice)) {
      await ctx.reply('❌ Prix invalide. Entrez un nombre.');
      return;
    }
    
    ctx.wizard.state.asset.buyPrice = buyPrice;
    await ctx.reply('Quel est le prix de vente recommandé? (en $)');
    return ctx.wizard.next();
  },

  // Step 6: Get target price
  async (ctx) => {
    const sellPrice = parseFloat(ctx.message.text);
    if (isNaN(sellPrice)) {
      await ctx.reply('❌ Prix invalide. Entrez un nombre.');
      return;
    }
    
    ctx.wizard.state.asset.sellPrice = sellPrice;
    await ctx.reply('Quel est le prix actuel/cible? (en $)');
    return ctx.wizard.next();
  },

  // Step 7: Confirmation
  async (ctx) => {
    const targetPrice = parseFloat(ctx.message.text);
    if (isNaN(targetPrice)) {
      await ctx.reply('❌ Prix invalide. Entrez un nombre.');
      return;
    }
    
    ctx.wizard.state.asset.targetPrice = targetPrice;
    ctx.wizard.state.asset.id = ctx.wizard.state.asset.name.toLowerCase().replace(/\s+/g, '_');
    ctx.wizard.state.asset.enabled = true;

    let confirmMessage = '📊 **Confirmation de l\'actif:**\n\n';
    confirmMessage += `Nom: ${ctx.wizard.state.asset.name}\n`;
    confirmMessage += `Symbol: ${ctx.wizard.state.asset.symbol}\n`;
    confirmMessage += `Prix cible: $${ctx.wizard.state.asset.targetPrice}\n`;
    confirmMessage += `🟢 Acheter: $${ctx.wizard.state.asset.buyPrice}\n`;
    confirmMessage += `🔴 Vendre: $${ctx.wizard.state.asset.sellPrice}\n`;
    confirmMessage += `\nTout est correct?`;

    await ctx.reply(confirmMessage,
      Markup.inlineKeyboard([
        [Markup.button.callback('✅ Confirmer', 'confirm_add_asset')],
        [Markup.button.callback('❌ Annuler', 'cancel_add_asset')]
      ])
    );

    return ctx.wizard.next();
  },

  // Step 8: Final
  async (ctx) => {
    await ctx.answerCallbackQuery();
    return ctx.scene.leave();
  }
);

const editAssetScene = new WizardScene(
  'edit_asset_wizard',
  
  async (ctx) => {
    const assetId = ctx.session.editingAssetId;
    const asset = DataManager.getAsset(assetId);
    
    if (!asset) {
      await ctx.reply('Actif non trouvé.');
      return ctx.scene.leave();
    }

    ctx.wizard.state.asset = { ...asset };

    await ctx.reply('Que voulez-vous modifier?',
      Markup.inlineKeyboard([
        [Markup.button.callback('💰 Prix cible', 'edit_target_price')],
        [Markup.button.callback('🟢 Prix d\'achat', 'edit_buy_price')],
        [Markup.button.callback('🔴 Prix de vente', 'edit_sell_price')],
        [Markup.button.callback('🔗 URL TradingView', 'edit_url')],
        [Markup.button.callback('« Annuler', 'cancel_edit')]
      ])
    );

    return ctx.wizard.next();
  },

  async (ctx) => {
    return ctx.scene.leave();
  }
);

module.exports = {
  addAssetScene,
  editAssetScene
};
