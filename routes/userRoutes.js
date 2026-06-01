const express = require("express");

const router = express.Router();

const {
    registerUser,
    loginUser,
    getProfile
} = require("../controllers/userController");

const { protect } = require("../middleware/authMiddleware");


// REGISTER
router.post("/register", registerUser);


// LOGIN
router.post("/login", loginUser);


// PROFILE
router.get("/profile", protect, getProfile);


module.exports = router;