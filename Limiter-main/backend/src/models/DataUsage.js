const mongoose = require("mongoose");

const DataUsageSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  limitMB: { type: Number, default: 0 },
  usedMB: { type: Number, default: 0 },
  notified: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model("DataUsage", DataUsageSchema);
