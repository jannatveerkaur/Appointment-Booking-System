const express = require("express");

const dotenv = require("dotenv");

const cors = require("cors");

const morgan = require("morgan");

const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");

const appointmentRoutes = require("./routes/appointmentRoutes");

const errorHandler = require("./middleware/errorMiddleware");


// CONFIG
dotenv.config();


// DATABASE
connectDB();


// APP
const app = express();


// MIDDLEWARE
app.use(express.json());

app.use(cors());

app.use(morgan("dev"));


// ROUTES
app.get("/", (req, res) => {
    res.json({
        message: "Appointment Booking API Running"
    });
});

app.use("/api/users", userRoutes);

app.use("/api/appointments", appointmentRoutes);


// ERROR HANDLER
app.use(errorHandler);


// PORT
const PORT = process.env.PORT || 5000;


// SERVER
app.listen(PORT, () => {
    console.log(`Server running on port: http://localhost:${PORT}`);
});