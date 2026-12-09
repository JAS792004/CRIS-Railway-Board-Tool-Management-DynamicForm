const express = require("express");
const cors = require("cors");

const pool = require("./db/pool");
const zoneRoutes = require("./routes/zones");
const workshopRoutes = require("./routes/workshops");
const toolRoutes = require("./routes/tools");
const formRoutes = require("./routes/forms");
const dashboardRoutes = require("./routes/dashboard");
const responseRoutes = require("./routes/responses");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.send("CRIS Railway Form System API Running");
});

// Database Test Route
app.get("/test-db", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT current_database();"
        );

        res.json(result.rows);
    } catch (err) {
        console.error(err);

        res.status(500).json({
            error: "Database connection failed"
        });
    }
});

// API Routes
app.use("/api/zones", zoneRoutes);
app.use("/api/workshops", workshopRoutes);
app.use("/api/tools", toolRoutes);
app.use("/api/forms", formRoutes);
app.use("/api/dashboard",dashboardRoutes);
app.use("/api/responses", responseRoutes);

// Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});