const DataManager = require('../utils/dataManager');
const GeminiAI = require('../utils/geminiAI');

const infoCommand = async (ctx) => {
  const args = ctx.message.text.split(' ').slice(1).join(' ').toLowerCase();

  if (!args) {
    let message = '💡 **Utilisation:** `/info <asset>`\n\n';
    message += '**Actifs disponibles:**\n';
    
    const assets = DataManager.getAllAssets();
    if (assets.length === 0) {
      message += '_Aucun actif configuré._';
    } else {
      assets.forEach(asset => {
        message += `• ${asset.name} (${asset.symbol})\n`;
      });
    }
    
    message += '\n**Exemple:** `/info bitcoin`';
    return ctx.replyWithMarkdown(message);
  }

  // Cherche l'actif
  const assets = DataManager.getAllAssets();
  const asset = assets.find(a => 
    a.name.toLowerCase() === args || 
    a.symbol.toLowerCase() === args ||
    a.id === args
  );

  if (!asset) {
    return ctx.reply(`❌ Actif "${args}" non trouvé.`);
  }

  let message = `📊 **${asset.name} (${asset.symbol})**\n\n`;
  message += `💰 Prix actuel: $${asset.targetPrice}\n`;
  message += `🟢 Acheter à: $${asset.buyPrice}\n`;
  message += `🔴 Vendre à: $${asset.sellPrice}\n\n`;
  message += `🤖 *Analyse IA en cours...*`;

  const sentMessage = await ctx.replyWithMarkdown(message);

  try {
    const analysis = await GeminiAI.analyzeAsset(
      asset.name,
      asset.targetPrice,
      asset.buyPrice,
      asset.sellPrice
    );

    let fullMessage = `📊 **${asset.name} (${asset.symbol})**\n\n`;
    fullMessage += `💰 Prix actuel: $${asset.targetPrice}\n`;
    fullMessage += `🟢 Acheter à: $${asset.buyPrice}\n`;
    fullMessage += `🔴 Vendre à: $${asset.sellPrice}\n\n`;
    fullMessage += `**Recommandation IA:**\n${analysis}`;

    await ctx.telegram.editMessageText(
      ctx.chat.id,
      sentMessage.message_id,
      null,
      fullMessage,
      { parse_mode: 'Markdown' }
    );
  } catch (error) {
    console.error('Error getting analysis:', error);
    await ctx.reply('❌ Erreur lors de l\'analyse IA.');
  }
};

module.exports = infoCommand;
