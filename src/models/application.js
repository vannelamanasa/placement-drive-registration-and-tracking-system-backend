import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  driveId: { type: mongoose.Schema.Types.ObjectId, ref: "PlacementDrive" },
  status: {
    type: String,
    enum: ["APPLIED", "SHORTLISTED", "SELECTED", "REJECTED"],
    default: "APPLIED"
  },
  appliedAt: { type: Date, default: Date.now }
});

export default mongoose.model("Application", applicationSchema);
