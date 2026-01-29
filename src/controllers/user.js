
import User from "../models/user";
import Application from "../models/application";

/**
 * GET LOGGED-IN USER PROFILE
 */
export const getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId)
      .select("-password")
      .populate("role");

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * UPDATE STUDENT PROFILE
 */
export const updateProfile = async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.user.userId,
      { profile: req.body },
      { new: true }
    ).select("-password");

    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * GET ALL STUDENTS (ADMIN)
 */
export const getAllStudents = async (req, res) => {
  try {
    const students = await User.find()
      .populate("role")
      .select("-password");

    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * GET MY APPLICATION STATUS (STUDENT)
 */
export const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      studentId: req.user.userId
    }).populate("driveId");

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
