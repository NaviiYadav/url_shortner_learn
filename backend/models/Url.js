import mongoose from "mongoose";

const urlSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    longUrl: { type: String, required: true },
    shortCode: { type: String, unique: true },
    clickCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Url", urlSchema);
