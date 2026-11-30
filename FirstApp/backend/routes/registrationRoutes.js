import express from "express";
import {
  createRegistration,
  getRegistrations,
  getRegistrationById,
  updateRegistration,
  deleteRegistration
} from "../controllers/registrationController.js";

const router = express.Router();

router.route("/")
  .post(createRegistration)
  .get(getRegistrations);

router.route("/:id")
  .get(getRegistrationById)
  .put(updateRegistration)
  .delete(deleteRegistration);

export default router;
