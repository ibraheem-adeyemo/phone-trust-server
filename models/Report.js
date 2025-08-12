import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema(
  {
    phone: { type: mongoose.Schema.Types.ObjectId, ref: 'Phone', required: true },
    reporter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    reason: { type: String, required: true },
    status: {
      type: String,
      enum: ['pending', 'reviewed', 'dismissed'],
      default: 'pending',
    },
    adminNote: { type: String }, // Optional note from admin
  },
  {
    timestamps: true,
  }
);

const Report = mongoose.model('Report', reportSchema);

export default Report;
