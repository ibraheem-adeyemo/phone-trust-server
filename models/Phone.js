import mongoose from 'mongoose';

const phoneSchema = new mongoose.Schema(
  {
    brand: { type: String, required: true },
    model: { type: String, required: true },
    imei: { type: String, required: true, unique: true },
    registeredBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    isLost: { type: Boolean, default: false },
    statusNote: { type: String }, // optional note if flagged

    // ✅ Proof of ownership
    proofOfOwnership: {
      type: {
        fileUrl: { type: String }, // store image/pdf url (from Cloudinary, S3, etc.)
        fileType: { type: String, enum: ["image", "pdf", "other"], default: "image" },
        uploadedAt: { type: Date, default: Date.now },
      },
      required: false, // optional field
    },
  },
  {
    timestamps: true,
  }
);

const Phone = mongoose.model('Phone', phoneSchema);

export default Phone;
