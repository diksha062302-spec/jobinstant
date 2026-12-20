
import mongoose from 'mongoose';

const applicationStatus = [
  'Applied',
  'Interview',
  'Offer',
  'Rejected',
  'Accepted',
  'Withdrawn'
];

const ApplicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    company: {
      type: String,
      required: true,
      trim: true,
    },

    role: {
      type: String,
      required: true,
      trim: true,
    },

    status: {
      type: String,
      enum: applicationStatus,
      default: 'Applied',
    },

    dateApplied: {
      type: Date,
      default: Date.now,
    },

    location: {
      type: String,
    },

    notes: {
      type: String,
    },

    files: [{ type: String }],

  },
  {
    timestamps: true,
  }
);

// Indexes
ApplicationSchema.index({ user: 1, company: 1 });
ApplicationSchema.index({ user: 1, role: 1 });
ApplicationSchema.index({ user: 1, status: 1 });

export default mongoose.model('Application', ApplicationSchema);
