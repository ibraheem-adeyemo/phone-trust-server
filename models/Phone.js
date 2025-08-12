import mongoose from 'mongoose';

const phoneSchema = new mongoose.Schema(
  {
    brand: { type: String, required: true },
    model: { type: String, required: true },
    imei: { type: String, required: true, unique: true },
    registeredBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    isLost: { type: Boolean, default: false },
    statusNote: { type: String }, // optional note if flagged
  },
  {
    timestamps: true,
  }
);

const Phone = mongoose.model('Phone', phoneSchema);

export default Phone;
