const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '../../data/assets.json');

class DataManager {
  static readAssets() {
    try {
      const data = fs.readFileSync(DATA_FILE, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Error reading assets:', error);
      return { assets: [] };
    }
  }

  static writeAssets(data) {
    try {
      fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
      return true;
    } catch (error) {
      console.error('Error writing assets:', error);
      return false;
    }
  }

  static addAsset(asset) {
    const data = this.readAssets();
    asset.createdAt = new Date().toISOString();
    data.assets.push(asset);
    this.writeAssets(data);
    return asset;
  }

  static removeAsset(id) {
    const data = this.readAssets();
    data.assets = data.assets.filter(asset => asset.id !== id);
    this.writeAssets(data);
    return true;
  }

  static updateAsset(id, updates) {
    const data = this.readAssets();
    const index = data.assets.findIndex(asset => asset.id === id);
    if (index !== -1) {
      data.assets[index] = { ...data.assets[index], ...updates };
      this.writeAssets(data);
      return data.assets[index];
    }
    return null;
  }

  static getAsset(id) {
    const data = this.readAssets();
    return data.assets.find(asset => asset.id === id);
  }

  static getAllAssets() {
    const data = this.readAssets();
    return data.assets;
  }
}

module.exports = DataManager;
