import mongoose from "mongoose";

const shareLinkSchema = new mongoose.Schema({
  file: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "File",
    required: true,
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  passwordHash: {
    type: String,
    select: false, // don’t return by default
  },
  expiresAt: {
    type: Date,
    default: () => new Date(Date.now() + 24 * 60 * 60 * 1000), // 24h default
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

export default mongoose.model('ShareLink' , shareLinkSchema)