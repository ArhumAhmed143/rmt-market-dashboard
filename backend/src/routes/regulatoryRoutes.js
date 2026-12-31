import express from 'express';
import {
  getDrapRegulatory,
  getReferenceCountries,
} from '../controllers/regulatoryController.js';

const router = express.Router();

router.get('/drap', getDrapRegulatory);
router.get('/reference-countries', getReferenceCountries);

export default router;
