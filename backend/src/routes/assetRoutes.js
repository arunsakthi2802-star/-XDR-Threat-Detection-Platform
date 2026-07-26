const express = require('express');
const router = express.Router();
const { getAssets, createAsset, getAssetDetails } = require('../controllers/assetController');

router.get('/', getAssets);
router.post('/', createAsset);
router.get('/:id', getAssetDetails);

module.exports = router;
