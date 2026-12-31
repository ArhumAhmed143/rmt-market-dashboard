import express from 'express';
import {
  getMarketOverview,
  getImportCategories,
  getTopSuppliers,
} from '../controllers/marketController.js';

const router = express.Router();

router.get('/overview', getMarketOverview);
router.get('/categories', getImportCategories);
router.get('/suppliers', getTopSuppliers);

export default router;
