require('dotenv').config();

const { Telegraf, Markup, session, WizardScene, Stage, BaseScene } = require('telegraf');
const infoCommand = require('./src/commands/infoCommand');
const setupCallbackHandlers = require('./src/handlers/callbackHandlers');
const { addAssetScene, editAssetScene } = require('./src/scenes/assetManagement');
const { showMainMenu } = require('./src/scenes/mainMenu');
const DataManager = require('./src/utils/dataManager');

const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);

// Middleware
bot.use(session());

// Scenes
const stage = new Stage([
  addAssetScene,
  editAssetScene
]);
bot.use(stage.middleware());

// Commands
bot.start(async (ctx) => {
  let message = '👋 **Bienvenue sur le Trading Bot IA!**\n\n';
  message += '🤖 Ce bot analyse les actifs crypto et actions avec l\'IA Google Gemini.\n\n';
  message += '**Commandes disponibles:**\n';
  message += '• `/start` - Menu principal\n';
  message += '• `/info <asset>` - Analyser un actif\n';
  message += '• `/list` - Tous les actifs\n';
  message += '• `/help` - Aide\n\n';
  message += 'Commençons!';

  await ctx.replyWithMarkdown(message);
  await showMainMenu(ctx);
});

bot.command('list', (ctx) => {
  const assets = DataManager.getAllAssets();
  
  if (assets.length === 0) {
    return ctx.reply('Aucun actif configuré pour le moment.');
  }

  let message = '📊 **Actifs disponibles:**\n\n';
  assets.forEach((asset, idx) => {
    const status = asset.enabled ? '✅' : '❌';
    message += `${idx + 1}. ${status} **${asset.name}** (${asset.symbol})\n`;
    message += `   💰 Prix: $${asset.targetPrice}\n`;
    message += `   🟢 Acheter: $${asset.buyPrice} | 🔴 Vendre: $${asset.sellPrice}\n\n`;
  });

  ctx.replyWithMarkdown(message);
});

bot.command('info', infoCommand);

bot.command('help', (ctx) => {
  let message = '📚 **Aide**\n\n';
  message += '**Trading Bot IA** - Analyse vos actifs avec l\'intelligence artificielle.\n\n';
  message += '**Commandes:**\n';
  message += '`/start` - Retourner au menu principal\n';
  message += '`/list` - Voir tous les actifs\n';
  message += '`/info <asset>` - Obtenir une analyse IA\n';
  message += '`/help` - Cette aide\n\n';
  message += '**Boutons:**\n';
  message += '• ➕ Ajouter actif - Ajouter un nouvel actif TradingView\n';
  message += '• 📊 Voir analyses - Analyser vos actifs\n';
  message += '• ⚙️ Configuration - Paramètres du bot\n\n';
  message += '**Exemple:** `/info bitcoin`';

  ctx.replyWithMarkdown(message);
});

// Setup callback handlers
setupCallbackHandlers(bot);

// Error handling
bot.on('error', (err) => {
  console.error('Telegraf error:', err);
});

bot.catch((err) => {
  console.error('Bot catch error:', err);
});

// Launch bot
bot.launch();
console.log('🤖 Trading Bot IA lancé avec succès!');

// Handle graceful shutdown
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
