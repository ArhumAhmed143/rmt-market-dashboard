import mongoose from 'mongoose';

const TranslationSchema = new mongoose.Schema(
  {
    language: {
      type: String,
      required: true,
      unique: true,
      enum: ['en', 'ur'],
    },
    translations: {
      type: Map,
      of: mongoose.Schema.Types.Mixed,
      required: true,
    },
  },
  {
    collection: 'translations',
    timestamps: true,
  }
);

export const Translation = mongoose.model('Translation', TranslationSchema);
