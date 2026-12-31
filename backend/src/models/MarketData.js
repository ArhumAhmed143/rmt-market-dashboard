import mongoose from 'mongoose';

const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  share: { type: Number, required: true },
});

const SupplierSchema = new mongoose.Schema({
  rank: { type: Number, required: true },
  country: { type: String, required: true },
  share: { type: Number, default: null },
});

const MarketDataSchema = new mongoose.Schema(
  {
    market_overview: {
      total_market_size_usd: { type: Number, required: true },
      growth_rate: { type: String, required: true },
      import_dependency: { type: String, required: true },
      recorded_imports_cif_usd: { type: Number, required: true },
      total_importers: { type: Number, required: true },
      supplier_countries: { type: Number, required: true },
      local_manufacturers: { type: Number, required: true },
      top_supplier: { type: String, required: true },
      top_supplier_share: { type: String, required: true },
      top_5_suppliers_combined: { type: String, required: true },
    },
    import_categories: [CategorySchema],
    top_suppliers: [SupplierSchema],
  },
  {
    collection: 'marketdata',
    timestamps: true,
  }
);

export const MarketData = mongoose.model('MarketData', MarketDataSchema);
