import mongoose from "mongoose";

const driveSchema = new mongoose.Schema({
  companyName: String,
  jobRole: String,
  eligibility: {
    cgpa: Number,
    department: String
  },
  package: String,
  applicationDeadline: Date,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

export default mongoose.model("PlacementDrive", driveSchema);

