const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const applicationRoutes = require("./routes/application.routes");
const adminRoutes = require("./routes/admin.routes"); // ✅ این خط اضافه شد

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());

// Root route
app.get("/", (req, res) => {
    res.send("War Child Backend Running");
});

// Routes
app.use("/api", applicationRoutes);      // Apply form routes
app.use("/api/admin", adminRoutes);      // Admin panel routes ✅

module.exports = app;
