import mongoose from 'mongoose';

const InquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Contact name is required'],
      trim: true,
      maxlength: 100,
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
      maxlength: 150,
    },
    country: {
      type: String,
      trim: true,
      default: '',
    },
    interest: {
      type: String,
      enum: ['regulatory_advisory', 'authorized_rep', 'contract_mfg', 'market_entry', 'general'],
      default: 'general',
    },
    requirement: {
      type: String,
      required: [true, 'Requirement details are required'],
      trim: true,
      maxlength: 2000,
    },
    status: {
      type: String,
      enum: ['new', 'in_review', 'contacted', 'closed'],
      default: 'new',
    },
    ipAddress: {
      type: String,
      default: '',
    },
  },
  {
    collection: 'inquiries',
    timestamps: true,
  }
);

export const Inquiry = mongoose.model('Inquiry', InquirySchema);
