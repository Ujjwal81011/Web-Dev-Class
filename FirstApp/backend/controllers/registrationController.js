import Registration from "../models/Registration.js";

// POST /api/registrations
export const createRegistration = async (req, res) => {
  try {
    const registration = await Registration.create(req.body);
    res.status(201).json({
      message: "Registration created successfully",
      data: registration
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email is already registered" });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: "Validation failed",
        errors: Object.values(error.errors).map(item => item.message)
      });
    }
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/registrations
export const getRegistrations = async (_req, res) => {
  try {
    const registrations = await Registration.find().select("-password").sort({ createdAt: -1 });
    res.json({ data: registrations });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/registrations/:id
export const getRegistrationById = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id).select("-password");
    if (!registration) return res.status(404).json({ message: "Registration not found" });
    res.json({ data: registration });
  } catch {
    res.status(400).json({ message: "Invalid registration ID" });
  }
};

// PUT /api/registrations/:id
export const updateRegistration = async (req, res) => {
  try {
    const registration = await Registration.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).select("-password");

    if (!registration) return res.status(404).json({ message: "Registration not found" });
    res.json({ message: "Registration updated successfully", data: registration });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email is already registered" });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: "Validation failed",
        errors: Object.values(error.errors).map(item => item.message)
      });
    }
    res.status(400).json({ message: "Invalid registration data or ID" });
  }
};

// DELETE /api/registrations/:id
export const deleteRegistration = async (req, res) => {
  try {
    const registration = await Registration.findByIdAndDelete(req.params.id);
    if (!registration) return res.status(404).json({ message: "Registration not found" });
    res.json({ message: "Registration deleted successfully" });
  } catch {
    res.status(400).json({ message: "Invalid registration ID" });
  }
};
