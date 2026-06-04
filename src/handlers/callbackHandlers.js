const { Markup } = require('telegraf');
const DataManager = require('../utils/dataManager');
const { showMainMenu, viewAssets, showAssetDetail } = require('../scenes/mainMenu');

const setupCallbackHandlers = (bot) => {
  // Main menu
  bot.action('main_menu', showMainMenu);
  bot.action('refresh', showMainMenu);

  // View analysis
  bot.action('view_analysis', viewAssets);

  // Asset interactions
  bot.action(/^asset_(.+)$/, async (ctx) => {
    const assetId = ctx.match[1];
    await showAssetDetail(ctx, assetId);
  });

  // Add asset
  bot.action('add_asset', async (ctx) => {
    await ctx.answerCallbackQuery();
    await ctx.scene.enter('add_asset_wizard');
  });

  // Confirm add asset
  bot.action('confirm_add_asset', async (ctx) => {
    const asset = ctx.scene.state?.asset || ctx.wizard?.state?.asset;
    if (asset) {
      DataManager.addAsset(asset);
      await ctx.reply(`✅ Actif "${asset.name}" ajouté avec succès!`);
    }
    await ctx.answerCallbackQuery();
    await ctx.scene.leave();
    await showMainMenu(ctx);
  });

  // Cancel add asset
  bot.action('cancel_add_asset', async (ctx) => {
    await ctx.answerCallbackQuery();
    await ctx.scene.leave();
    await showMainMenu(ctx);
  });

  // Delete asset
  bot.action(/^delete_asset_(.+)$/, async (ctx) => {
    const assetId = ctx.match[1];
    const asset = DataManager.getAsset(assetId);

    if (asset) {
      await ctx.reply(
        `🗑️ Êtes-vous sûr de vouloir supprimer "${asset.name}"?`,
        Markup.inlineKeyboard([
          [Markup.button.callback('✅ Oui', `confirm_delete_${assetId}`)],
          [Markup.button.callback('❌ Non', `cancel_delete_${assetId}`)]
        ])
      );
    }
    await ctx.answerCallbackQuery();
  });

  bot.action(/^confirm_delete_(.+)$/, async (ctx) => {
    const assetId = ctx.match[1];
    DataManager.removeAsset(assetId);
    await ctx.reply('✅ Actif supprimé!');
    await ctx.answerCallbackQuery();
    await showMainMenu(ctx);
  });

  bot.action(/^cancel_delete_(.+)$/, async (ctx) => {
    await ctx.answerCallbackQuery();
  });

  // Edit asset
  bot.action(/^edit_asset_(.+)$/, async (ctx) => {
    const assetId = ctx.match[1];
    ctx.session.editingAssetId = assetId;
    await ctx.answerCallbackQuery();
    await ctx.scene.enter('edit_asset_wizard');
  });

  // Alerts
  bot.action(/^alerts_(.+)$/, async (ctx) => {
    const assetId = ctx.match[1];
    const asset = DataManager.getAsset(assetId);
    
    if (asset) {
      let message = `⏰ **Alertes pour ${asset.name}**\n\n`;
      message += `Prix actuel: $${asset.targetPrice}\n\n`;
      message += 'Configurez vos alertes:';
      
      await ctx.reply(message,
        Markup.inlineKeyboard([
          [Markup.button.callback('➕ Au-dessus de', `alert_above_${assetId}`)],
          [Markup.button.callback('➖ En dessous de', `alert_below_${assetId}`)],
          [Markup.button.callback('📋 Voir alertes', `view_alerts_${assetId}`)],
          [Markup.button.callback('« Retour', `asset_${assetId}`)]
        ])
      );
    }
    await ctx.answerCallbackQuery();
  });

  // Configuration
  bot.action('config', async (ctx) => {
    let message = '⚙️ **Configuration**\n\n';
    message += 'Sélectionnez une option:';
    
    await ctx.reply(message,
      Markup.inlineKeyboard([
        [Markup.button.callback('📊 Gérer actifs', 'view_analysis')],
        [Markup.button.callback('🤖 Paramètres IA', 'ai_settings')],
        [Markup.button.callback('🔔 Alertes', 'alert_settings')],
        [Markup.button.callback('« Retour', 'main_menu')]
      ])
    );
    await ctx.answerCallbackQuery();
  });

  bot.action('ai_settings', async (ctx) => {
    await ctx.reply('🤖 Paramètres IA\n\nFonctionnalité en développement...');
    await ctx.answerCallbackQuery();
  });

  bot.action('alert_settings', async (ctx) => {
    await ctx.reply('🔔 Alertes\n\nFonctionnalité en développement...');
    await ctx.answerCallbackQuery();
  });
};

module.exports = setupCallbackHandlers;
