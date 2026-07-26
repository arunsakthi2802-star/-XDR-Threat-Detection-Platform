const Asset = require('../models/Asset');
const Endpoint = require('../models/Endpoint');
const Server = require('../models/Server');
const Firewall = require('../models/Firewall');

exports.getAssets = async (req, res) => {
  try {
    const assets = await Asset.find().sort({ createdAt: -1 });
    res.json(assets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createAsset = async (req, res) => {
  try {
    const asset = new Asset(req.body);
    await asset.save();
    res.status(201).json(asset);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAssetDetails = async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.id);
    if (!asset) return res.status(404).json({ message: 'Asset not found' });

    let telemetry = null;
    if (asset.type === 'Endpoint' || asset.type === 'Laptop') {
      telemetry = await Endpoint.findOne({ assetId: asset._id });
    } else if (asset.type === 'Server') {
      telemetry = await Server.findOne({ assetId: asset._id });
    } else if (asset.type === 'Firewall') {
      telemetry = await Firewall.findOne({ assetId: asset._id });
    }

    res.json({ asset, telemetry });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
