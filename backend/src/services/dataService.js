import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { MarketData } from '../models/MarketData.js';
import { Regulatory } from '../models/Regulatory.js';
import { Inquiry } from '../models/Inquiry.js';
import { getIsConnected } from '../config/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to data.json at project root
const DATA_JSON_PATH = path.resolve(__dirname, '../../../data.json');
// Local fallback directory for inquiries when MongoDB is unavailable
const LOCAL_DATA_DIR = path.resolve(__dirname, '../../data');
const LOCAL_INQUIRIES_PATH = path.join(LOCAL_DATA_DIR, 'inquiries.json');

// Ensure local fallback data directory exists
if (!fs.existsSync(LOCAL_DATA_DIR)) {
  fs.mkdirSync(LOCAL_DATA_DIR, { recursive: true });
}

// Helper to read baseline data.json
export const readBaselineData = () => {
  try {
    const raw = fs.readFileSync(DATA_JSON_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('[dataService] Failed to read data.json:', err.message);
    throw new Error('Baseline market data unavailable');
  }
};

// Read local inquiries fallback file
const readLocalInquiries = () => {
  try {
    if (fs.existsSync(LOCAL_INQUIRIES_PATH)) {
      const raw = fs.readFileSync(LOCAL_INQUIRIES_PATH, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('[dataService] Error reading local inquiries:', err.message);
  }
  return [];
};

// Write to local inquiries fallback file
const appendLocalInquiry = (inquiry) => {
  try {
    const current = readLocalInquiries();
    current.unshift(inquiry);
    fs.writeFileSync(LOCAL_INQUIRIES_PATH, JSON.stringify(current, null, 2), 'utf-8');
  } catch (err) {
    console.error('[dataService] Error appending local inquiry:', err.message);
  }
};

export const dataService = {
  async getMarketOverview() {
    if (getIsConnected()) {
      try {
        const doc = await MarketData.findOne().lean();
        if (doc && doc.market_overview) {
          return doc.market_overview;
        }
      } catch (err) {
        console.warn('[dataService] Mongo query failed, falling back to data.json:', err.message);
      }
    }
    const baseline = readBaselineData();
    return baseline.market_overview;
  },

  async getImportCategories() {
    if (getIsConnected()) {
      try {
        const doc = await MarketData.findOne().lean();
        if (doc && doc.import_categories && doc.import_categories.length > 0) {
          return doc.import_categories;
        }
      } catch (err) {
        console.warn('[dataService] Mongo query failed, falling back to data.json:', err.message);
      }
    }
    const baseline = readBaselineData();
    return baseline.import_categories;
  },

  async getTopSuppliers() {
    if (getIsConnected()) {
      try {
        const doc = await MarketData.findOne().lean();
        if (doc && doc.top_suppliers && doc.top_suppliers.length > 0) {
          return doc.top_suppliers;
        }
      } catch (err) {
        console.warn('[dataService] Mongo query failed, falling back to data.json:', err.message);
      }
    }
    const baseline = readBaselineData();
    return baseline.top_suppliers;
  },

  async getDrapRegulatory() {
    if (getIsConnected()) {
      try {
        const doc = await Regulatory.findOne().lean();
        if (doc) {
          return doc;
        }
      } catch (err) {
        console.warn('[dataService] Mongo query failed, falling back to data.json:', err.message);
      }
    }
    const baseline = readBaselineData();
    return baseline.drap_regulatory;
  },

  async getReferenceCountries() {
    const regulatory = await this.getDrapRegulatory();
    return regulatory.reference_countries || [];
  },

  async createInquiry(inquiryData) {
    const enriched = {
      ...inquiryData,
      status: inquiryData.status || 'new',
      createdAt: new Date().toISOString(),
      id: Date.now().toString(),
    };

    if (getIsConnected()) {
      try {
        const inquiryDoc = new Inquiry(inquiryData);
        const saved = await inquiryDoc.save();
        return saved.toObject();
      } catch (err) {
        console.warn('[dataService] Mongo save failed, saving to local inquiries file:', err.message);
      }
    }

    appendLocalInquiry(enriched);
    return enriched;
  },

  async getAllInquiries() {
    if (getIsConnected()) {
      try {
        const docs = await Inquiry.find().sort({ createdAt: -1 }).lean();
        if (docs && docs.length > 0) {
          return docs;
        }
      } catch (err) {
        console.warn('[dataService] Mongo query failed, falling back to local file:', err.message);
      }
    }
    return readLocalInquiries();
  },
};
