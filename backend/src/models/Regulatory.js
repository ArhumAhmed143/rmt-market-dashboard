import mongoose from 'mongoose';

const RegulatorySchema = new mongoose.Schema(
  {
    classification: [{ type: String, required: true }],
    reference_countries: [{ type: String, required: true }],
    registration_fees_usd: {
      'Class A': { type: Number, required: true },
      'Class B': { type: Number, required: true },
      'Class C': { type: Number, required: true },
      'Class D': { type: Number, required: true },
    },
    validity_years: { type: Number, required: true, default: 5 },
    authorized_representative_required: { type: Boolean, required: true, default: true },
    e_portal_launched: { type: String, required: true },
    import_noc_system: { type: String, required: true },
    import_noc_effective: { type: String, required: true },
  },
  {
    collection: 'regulatory',
    timestamps: true,
  }
);

export const Regulatory = mongoose.model('Regulatory', RegulatorySchema);
