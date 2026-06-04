# 🤖 Trading Bot IA

**Bot Telegram** pour analyser les actifs crypto et actions avec **Google Gemini AI** et **TradingView**.

## ✨ Fonctionnalités

- ✅ **Analyse IA** avec Google Gemini
- 📊 **Gestion dynamique** des actifs TradingView
- 📦 **Base de données JSON** pour persister les données
- 📈 **Recommandations** (Acheter/Vendre/Attendre)
- 🔔 **Alertes de prix** configurables
- 🔗 **Import direct** depuis TradingView
- 🎨 **Interface Telegram** avec boutons
- 👥 **Support multi-utilisateurs** (MongoDB)
- 📝 **Historique des analyses**

## 🚀 Installation

### Prérequis
- Node.js >= 14
- Compte Telegram + Bot Token
- Clé API Google Gemini
- MongoDB (optionnel pour multi-utilisateurs)

### Étapes

1. **Clonez le repo**
   ```bash
   git clone https://github.com/K4L4SHH/trading-bot.git
   cd trading-bot
   ```

2. **Installez les dépendances**
   ```bash
   npm install
   ```

3. **Configurez les variables d'environnement**
   ```bash
   cp .env.example .env
   ```
   
   Éditez `.env` et ajoutez:
   ```
   TELEGRAM_BOT_TOKEN=your_bot_token_here
   GOOGLE_GEMINI_API_KEY=your_google_gemini_api_key_here
   MONGODB_URI=mongodb://localhost:27017/trading-bot
   NODE_ENV=development
   ```

4. **Lancez le bot**
   ```bash
   npm start
   ```
   
   Ou en mode développement:
   ```bash
   npm run dev
   ```

## 📖 Utilisation

### Commandes

```
/start         - Menu principal
/info bitcoin  - Analyser Bitcoin
/list          - Tous les actifs
/help          - Aide
```

### Boutons

- **➕ Ajouter actif** - Ajouter un nouvel actif
- **📊 Voir analyses** - Analyser vos actifs
- **⚙️ Configuration** - Paramètres
- **🗑️ Supprimer** - Retirer un actif
- **✏️ Modifier** - Éditer les prix
- **⏰ Alertes** - Configurer les alertes

## 📁 Structure

```
trading-bot/
├── src/
│   ├── commands/
│   │   └── infoCommand.js
│   ├── handlers/
│   │   └── callbackHandlers.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Analysis.js
│   │   └── Alert.js
│   ├── scenes/
│   │   ├── mainMenu.js
│   │   └── assetManagement.js
│   └── utils/
│       ├── dataManager.js
│       ├── geminiAI.js
│       └── tradingViewScraper.js
├── data/
│   └── assets.json
├── index.js
├── package.json
└── .env
```

## 🔧 Configuration

### Obtenir les clés API

**Google Gemini:**
1. Allez sur https://aistudio.google.com/
2. Créez un nouveau projet
3. Générez une clé API

**Telegram Bot:**
1. Ouvrez Telegram et cherchez `@BotFather`
2. Tapez `/newbot` et suivez les instructions
3. Copiez le token

## 💾 Base de données

Les actifs sont stockés en JSON dans `data/assets.json`:

```json
{
  "assets": [
    {
      "id": "bitcoin",
      "name": "Bitcoin",
      "symbol": "BTC",
      "tradingViewUrl": "https://www.tradingview.com/symbols/BTCUSD/",
      "targetPrice": 45000,
      "buyPrice": 42000,
      "sellPrice": 48000,
      "enabled": true,
      "createdAt": "2026-06-04"
    }
  ]
}
```

### MongoDB (Multi-utilisateurs)

Les modèles sont prêts pour MongoDB:
- **User** - Profil utilisateur et paramètres
- **Analysis** - Historique des analyses
- **Alert** - Alertes de prix configurées

## 🤖 Analyse IA

Le bot utilise **Google Gemini AI** pour:

- Analyser le prix de l'actif
- Comparer avec les seuils (achat/vente)
- Donner une recommandation (ACHETER/VENDRE/ATTENDRE)
- Évaluer le niveau de confiance
- Proposer un prix cible

## 📝 Exemple d'utilisation

```
Utilisateur: /info bitcoin

Bot:
📊 Bitcoin (BTC)

💰 Prix actuel: $45,000
🟢 Acheter à: $42,000
🔴 Vendre à: $48,000

**Recommandation IA:**
✅ ACHETER
Raison: Prix actuellement 7% sous le seuil d'achat
Confiance: HAUTE
Prochain prix cible: $50,000
```

## 🔮 Futur

- [x] Base de données JSON
- [x] Modèles MongoDB
- [ ] ⏰ Alertes de prix en temps réel
- [ ] 📊 Intégration API TradingView complète
- [ ] 📝 Historique des analyses (persisté)
- [ ] 🔔 Notifications push
- [ ] 📈 Graphiques de performance
- [ ] 👥 Support multi-utilisateurs complet
- [ ] 📋 Portefeuille de suivi
- [ ] 📊 Analyse technique avancée

## 🛠️ Développement

Pour ajouter des fonctionnalités:

1. **Créez une nouvelle scène** dans `src/scenes/`
2. **Ajoutez des handlers** dans `src/handlers/`
3. **Créez des commandes** dans `src/commands/`

## 📦 Dépendances principales

- **telegraf** - Framework Telegram
- **@google/generative-ai** - Google Gemini AI
- **axios** - Requêtes HTTP
- **cheerio** - Web scraping
- **mongoose** - ODM MongoDB
- **dotenv** - Variables d'environnement

## ⚠️ Limitations actuelles

- TradingView bloque les scrapers simples (utilisez l'API CoinGecko pour crypto)
- Les alertes ne sont pas encore implémentées en temps réel
- Pas de persistance en base de données (JSON uniquement)
- Support single-utilisateur par défaut

## 📄 Licence

MIT

## 👨‍💻 Auteur

K4L4SHH

---

**💡 Astuce:** Pour de meilleures analyses, mettez à jour régulièrement les prix avec `/info <asset>`!
