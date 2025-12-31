import mongoose from "mongoose";

const FileSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  category: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.File || mongoose.model("File", FileSchema);