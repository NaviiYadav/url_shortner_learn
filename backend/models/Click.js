import mongoose from "mongoose";

const clickSchema = new mongoose.Schema(
  {
    urlId: { type: mongoose.Schema.Types.ObjectId, ref: "Url" },
    ip: String,
    userAgent: String,
  },
  { timestamps: true }
);

export default mongoose.model("Click", clickSchema);
