import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    password: { type: String, required: true },
    ratings: [{ type: mongoose.Schema.Types.ObjectId, ref: "Rating" }],
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", userSchema);