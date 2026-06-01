const Appointment = require("../models/Appointment");


// CREATE APPOINTMENT
const createAppointment = async (req, res) => {

    try {

        const appointment = await Appointment.create({
            ...req.body,
            user: req.user._id
        });

        res.status(201).json({
            success: true,
            appointment
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};


// GET ALL APPOINTMENTS
const getAppointments = async (req, res) => {

    try {

        const appointments = await Appointment.find({
            user: req.user._id
        });

        res.status(200).json({
            success: true,
            count: appointments.length,
            appointments
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};


// GET SINGLE APPOINTMENT
const getSingleAppointment = async (req, res) => {

    try {

        const appointment = await Appointment.findById(
            req.params.id
        );

        if (!appointment) {
            return res.status(404).json({
                message: "Appointment not found"
            });
        }

        res.status(200).json({
            success: true,
            appointment
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};


// UPDATE APPOINTMENT
const updateAppointment = async (req, res) => {

    try {

        const appointment = await Appointment.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!appointment) {
            return res.status(404).json({
                message: "Appointment not found"
            });
        }

        res.status(200).json({
            success: true,
            appointment
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};


// DELETE APPOINTMENT
const deleteAppointment = async (req, res) => {

    try {

        const appointment = await Appointment.findByIdAndDelete(
            req.params.id
        );

        if (!appointment) {
            return res.status(404).json({
                message: "Appointment not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Appointment deleted"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    createAppointment,
    getAppointments,
    getSingleAppointment,
    updateAppointment,
    deleteAppointment
};

