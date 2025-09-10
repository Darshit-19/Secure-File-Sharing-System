import mongoose from "mongoose";

const auditLogSchema = new mongoose.Schema({
  file: { type: mongoose.Schema.Types.ObjectId, ref: "File", required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  shareLink: { type: mongoose.Schema.Types.ObjectId, ref: "ShareLink" },
  ip: String,
  action: {
    type: String,
    enum: ["UPLOAD", "DOWNLOAD", "DELETE", "SHARE_ACCESS"],
    required: true,
  },
  timestamp: { type: Date, default: Date.now },
});

export default mongoose.model("AuditLog", auditLogSchema);
