const { Markup } = require('telegraf');
const DataManager = require('../utils/dataManager');
const GeminiAI = require('../utils/geminiAI');

const showMainMenu = async (ctx) => {
  const assets = DataManager.getAllAssets();
  
  let message = '🏯 **BOT TRADING IA**\n\n';
  message += 'Gestion d\'actifs avec analyse IA en temps réel.\n\n';
  
  if (assets.length > 0) {
    message += '**Actifs disponibles:**\n';
    assets.forEach((asset, idx) => {
      const status = asset.enabled ? '✅' : '❌';
      message += `${idx + 1}. ${status} ${asset.name} (${asset.symbol})\n`;
    });
  } else {
    message += '*Aucun actif configuré pour le moment.*\n';
  }

  await ctx.reply(message, 
    Markup.inlineKeyboard([
      [Markup.button.callback('➕ Ajouter actif', 'add_asset')],
      [Markup.button.callback('📊 Voir analyses', 'view_analysis')],
      [Markup.button.callback('⚙️ Configuration', 'config')],
      [Markup.button.callback('🔄 Actualiser', 'refresh')]
    ])
  );
};

const viewAssets = async (ctx) => {
  const assets = DataManager.getAllAssets();
  
  if (assets.length === 0) {
    return ctx.reply('Aucun actif disponible.');
  }

  let keyboard = [];
  assets.forEach(asset => {
    keyboard.push([Markup.button.callback(`📊 ${asset.name}`, `asset_${asset.id}`)]);
  });
  keyboard.push([Markup.button.callback('« Retour', 'main_menu')]);

  await ctx.reply('Sélectionnez un actif:', Markup.inlineKeyboard(keyboard));
};

const showAssetDetail = async (ctx, assetId) => {
  const asset = DataManager.getAsset(assetId);
  
  if (!asset) {
    return ctx.reply('Actif non trouvé.');
  }

  let message = `📊 **${asset.name}**\n\n`;
  message += `Symbol: ${asset.symbol}\n`;
  message += `Prix actuel: $${asset.targetPrice}\n`;
  message += `🟢 Acheter: $${asset.buyPrice}\n`;
  message += `🔴 Vendre: $${asset.sellPrice}\n`;
  message += `URL: [TradingView](${asset.tradingViewUrl})\n`;
  message += `Status: ${asset.enabled ? '✅ Actif' : '❌ Inactif'}\n\n`;
  message += '**Analyse IA en cours...**';

  const sentMessage = await ctx.reply(message, { parse_mode: 'Markdown' });

  // Récupère l'analyse IA
  try {
    const analysis = await GeminiAI.analyzeAsset(
      asset.name,
      asset.targetPrice,
      asset.buyPrice,
      asset.sellPrice
    );
    
    let fullMessage = `📊 **${asset.name}**\n\n`;
    fullMessage += `Symbol: ${asset.symbol}\n`;
    fullMessage += `Prix actuel: $${asset.targetPrice}\n`;
    fullMessage += `🟢 Acheter: $${asset.buyPrice}\n`;
    fullMessage += `🔴 Vendre: $${asset.sellPrice}\n`;
    fullMessage += `URL: [TradingView](${asset.tradingViewUrl})\n`;
    fullMessage += `Status: ${asset.enabled ? '✅ Actif' : '❌ Inactif'}\n\n`;
    fullMessage += `**Analyse IA:**\n${analysis}`;

    await ctx.telegram.editMessageText(
      ctx.chat.id,
      sentMessage.message_id,
      null,
      fullMessage,
      { parse_mode: 'Markdown' }
    );
  } catch (error) {
    console.error('Error updating analysis:', error);
  }

  await ctx.answerCallbackQuery();

  await ctx.reply('Options:', 
    Markup.inlineKeyboard([
      [Markup.button.callback('✏️ Modifier', `edit_asset_${assetId}`)],
      [Markup.button.callback('🗑️ Supprimer', `delete_asset_${assetId}`)],
      [Markup.button.callback('⏰ Alertes', `alerts_${assetId}`)],
      [Markup.button.callback('« Retour', 'view_analysis')]
    ])
  );
};

module.exports = {
  showMainMenu,
  viewAssets,
  showAssetDetail
};
