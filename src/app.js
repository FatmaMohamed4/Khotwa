const express = require("express");
const cors = require("cors");

const studentRoutes = require("../src/routes/student.routes.js");
const errorHandler = require("./error/errorHandler.js");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/students", studentRoutes);

// Health Check
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to Khotwa API"
    });
});

// Not Found
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found"
    });
});


app.use(errorHandler);

module.exports = app;