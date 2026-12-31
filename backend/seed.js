import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { MarketData } from './src/models/MarketData.js';
import { Regulatory } from './src/models/Regulatory.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

const DATA_JSON_PATH = path.resolve(__dirname, '../data.json');
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/rmt_market_intelligence';

async function seedDatabase() {
  console.log('==================================================');
  console.log('Revive Medical Technologies (RMT) — Database Seed');
  console.log('==================================================');

  if (!fs.existsSync(DATA_JSON_PATH)) {
    console.error(`[Error] data.json not found at ${DATA_JSON_PATH}`);
    process.exit(1);
  }

  const rawData = fs.readFileSync(DATA_JSON_PATH, 'utf-8');
  const parsedData = JSON.parse(rawData);

  console.log(`Connecting to MongoDB: ${MONGODB_URI}...`);
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    console.log('Connected to MongoDB successfully.');

    // 1. Seed MarketData
    console.log('Clearing old MarketData...');
    await MarketData.deleteMany({});
    const marketDoc = new MarketData({
      market_overview: parsedData.market_overview,
      import_categories: parsedData.import_categories,
      top_suppliers: parsedData.top_suppliers,
    });
    await marketDoc.save();
    console.log('✅ MarketData seeded successfully (Overview + 6 Categories + 5 Suppliers)');

    // 2. Seed Regulatory
    console.log('Clearing old Regulatory data...');
    await Regulatory.deleteMany({});
    const regDoc = new Regulatory({
      classification: parsedData.drap_regulatory.classification,
      reference_countries: parsedData.drap_regulatory.reference_countries,
      registration_fees_usd: parsedData.drap_regulatory.registration_fees_usd,
      validity_years: parsedData.drap_regulatory.validity_years,
      authorized_representative_required: parsedData.drap_regulatory.authorized_representative_required,
      e_portal_launched: parsedData.drap_regulatory.e_portal_launched,
      import_noc_system: parsedData.drap_regulatory.import_noc_system,
      import_noc_effective: parsedData.drap_regulatory.import_noc_effective,
    });
    await regDoc.save();
    console.log('✅ Regulatory data seeded successfully (DRAP Classes + 17 Reference Countries + Fees)');

    console.log('==================================================');
    console.log('Database seeding complete!');
    console.log('==================================================');
    process.exit(0);
  } catch (err) {
    console.error('[Error during seeding]:', err.message);
    console.error('Ensure MongoDB is running or specify a valid MONGODB_URI in server/.env');
    process.exit(1);
  }
}

seedDatabase();
