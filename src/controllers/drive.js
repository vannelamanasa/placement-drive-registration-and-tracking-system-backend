import PlacementDrive from "../models/placementDrive";
import Application from "../models/application";

/**
 * CREATE PLACEMENT DRIVE (ADMIN)
 */
export const createDrive = async (req, res) => {
  try {
    const drive = await PlacementDrive.create({
      ...req.body,
      createdBy: req.user.userId
    });

    res.status(201).json(drive);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * GET ALL DRIVES (ADMIN / STUDENT)
 */
export const getAllDrives = async (req, res) => {
  try {
    const drives = await PlacementDrive.find().sort({ createdAt: -1 });
    res.json(drives);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * APPLY FOR DRIVE (STUDENT)
 */
export const applyForDrive = async (req, res) => {
  try {
    const { driveId } = req.params;

    const alreadyApplied = await Application.findOne({
      studentId: req.user.userId,
      driveId
    });

    if (alreadyApplied)
      return res.status(400).json({ message: "Already applied" });

    await Application.create({
      studentId: req.user.userId,
      driveId
    });

    res.json({ message: "Applied successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * UPDATE APPLICATION STATUS (ADMIN)
 */
export const updateApplicationStatus = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { status } = req.body;

    await Application.findByIdAndUpdate(applicationId, { status });

    res.json({ message: "Application status updated" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
