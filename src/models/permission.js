import mongoose from "mongoose";

const permissionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true, // e.g., "create_drive", "view_applications"
  },
  description: {
    type: String,
  },
});

const Permission = mongoose.model("Permission", permissionSchema);
export default Permission;
