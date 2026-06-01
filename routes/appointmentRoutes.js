const express = require("express");

const router = express.Router();

const {
    createAppointment,
    getAppointments,
    getSingleAppointment,
    updateAppointment,
    deleteAppointment
} = require("../controllers/appointmentController");

const { protect } = require("../middleware/authMiddleware");


// CREATE APPOINTMENT
router.post("/", protect, createAppointment);


// GET ALL APPOINTMENTS
router.get("/", protect, getAppointments);


// GET SINGLE APPOINTMENT
router.get("/:id", protect, getSingleAppointment);


// UPDATE APPOINTMENT
router.put("/:id", protect, updateAppointment);


// DELETE APPOINTMENT
router.delete("/:id", protect, deleteAppointment);


module.exports = router;

